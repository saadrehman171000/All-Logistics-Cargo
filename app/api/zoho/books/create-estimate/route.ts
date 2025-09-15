import { NextResponse } from "next/server"
import { ensureBooksContactByEmail, createBooksEstimate, type BooksLineItem } from "@/lib/zoho"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as any
    const email = String(body.customer_email ?? body.email ?? "").trim()
    const items = Array.isArray(body.items) ? body.items : []
    const shipping = body.shipping != null ? Number(body.shipping) : undefined
    const tax = body.tax != null ? Number(body.tax) : undefined

    if (!email) {
      return NextResponse.json({ error: "Missing customer_email" }, { status: 400 })
    }
    if (!items.length) {
      return NextResponse.json({ error: "Items are required" }, { status: 400 })
    }

    const contact = await ensureBooksContactByEmail(email)

    const line_items: BooksLineItem[] = items.map((it: any) => ({
      name: String(it.name ?? "Item"),
      rate: Number(it.price ?? it.rate ?? 0),
      quantity: Number(it.qty ?? it.quantity ?? 1),
      tax_percentage: tax != null ? Number(tax) : undefined,
    }))

    const estimate = await createBooksEstimate({
      customer_id: contact.contact_id,
      line_items,
      shipping_charge: shipping,
    })

    return NextResponse.json({ estimate }, { status: 200 })
  } catch (error) {
    console.error("create-estimate error:", error)
    return NextResponse.json({ error: "Failed to create estimate" }, { status: 500 })
  }
}


