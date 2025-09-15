import { NextResponse } from "next/server"
import { ensureBooksContactByEmail, createBooksInvoice, emailBooksInvoice, type BooksLineItem } from "@/lib/zoho"
import { validateCustomerData, validateLineItems, sanitizeString } from "@/lib/validation"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as any
    const email = sanitizeString(String(body.customer_email ?? body.email ?? ""))
    const items = Array.isArray(body.items) ? body.items : []
    const shipping = body.shipping != null ? Number(body.shipping) : undefined
    const sendEmail = Boolean(body.send_email || body.send)
    const tax = body.tax != null ? Number(body.tax) : undefined

    // Validate customer email
    const customerValidation = validateCustomerData({ email, name: "temp" })
    if (!customerValidation.valid) {
      return NextResponse.json({ 
        error: "Invalid customer email", 
        details: customerValidation.errors 
      }, { status: 400 })
    }

    // Validate line items
    const itemsValidation = validateLineItems(items)
    if (!itemsValidation.valid) {
      return NextResponse.json({ 
        error: "Invalid line items", 
        details: itemsValidation.errors 
      }, { status: 400 })
    }

    const contact = await ensureBooksContactByEmail(email)

    const line_items: BooksLineItem[] = items.map((it: any) => ({
      name: String(it.name ?? "Item"),
      rate: Number(it.price ?? it.rate ?? 0),
      quantity: Number(it.qty ?? it.quantity ?? 1),
      tax_percentage: tax != null ? Number(tax) : undefined,
    }))

    const invoice = await createBooksInvoice({
      customer_id: contact.contact_id,
      line_items,
      shipping_charge: shipping,
      send_on_create: sendEmail,
    })

    const invoiceUrl = invoice?.invoice_url ?? invoice?.url ?? null
    const pdfUrl = invoice?.pdf_url ?? null

    // If send flag provided but API didn't send (e.g., some editions), attempt explicit email
    if (sendEmail && invoice?.invoice_id && invoice?.is_emailed !== true) {
      try {
        await emailBooksInvoice(invoice.invoice_id)
      } catch (e) {
        console.warn("emailBooksInvoice fallback failed:", e)
      }
    }

    return NextResponse.json({ invoice, invoice_url: invoiceUrl, pdf_url: pdfUrl }, { status: 200 })
  } catch (error) {
    console.error("create-invoice error:", error)
    return NextResponse.json({ error: "Failed to create invoice" }, { status: 500 })
  }
}


