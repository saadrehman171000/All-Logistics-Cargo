import { NextResponse } from "next/server"
import { ensureBooksContactByEmail, splitName } from "@/lib/zoho"
import { validateCustomerData, sanitizeString } from "@/lib/validation"

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>
    const email = sanitizeString(String(body.customer_email ?? body.email ?? ""))
    const name = sanitizeString(String(body.name ?? body.customer_name ?? ""))
    const company = sanitizeString(String(body.company ?? body.company_name ?? ""))

    // Validate customer data
    const validation = validateCustomerData({ email, name, phone: body.phone })
    if (!validation.valid) {
      return NextResponse.json({ 
        error: "Validation failed", 
        details: validation.errors 
      }, { status: 400 })
    }

    const { firstName, lastName } = splitName(name || email.split("@")[0])
    const contactName = [firstName, lastName].filter(Boolean).join(" ") || email.split("@")[0]

    const contact = await ensureBooksContactByEmail(email, contactName, company || undefined)

    return NextResponse.json({ contact }, { status: 200 })
  } catch (error) {
    console.error("create-customer error:", error)
    return NextResponse.json({ error: "Failed to create customer" }, { status: 500 })
  }
}


