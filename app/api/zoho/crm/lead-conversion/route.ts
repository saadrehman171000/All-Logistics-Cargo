import { NextResponse } from "next/server"
import { ensureBooksContactByEmail } from "@/lib/zoho"

// CRM webhook for lead conversion to customer
// This webhook should be triggered when a lead is converted to a contact/account in CRM
// Example payload shape:
// {
//   "event": "lead.converted",
//   "lead_id": "123456789",
//   "contact_id": "987654321",
//   "account_id": "456789123",
//   "email": "customer@example.com",
//   "first_name": "John",
//   "last_name": "Doe",
//   "company": "ACME Corp",
//   "phone": "+1234567890"
// }

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as any
    const event = String(body.event ?? "").trim()
    const email = String(body.email ?? "").trim()
    const firstName = String(body.first_name ?? "").trim()
    const lastName = String(body.last_name ?? "").trim()
    const company = String(body.company ?? "").trim()
    const phone = String(body.phone ?? "").trim()

    // Only process lead conversion events
    if (!event || !event.toLowerCase().includes("convert")) {
      return NextResponse.json({ message: "Ignored: not a conversion event" }, { status: 200 })
    }

    if (!email) {
      return NextResponse.json({ error: "Missing email in conversion payload" }, { status: 400 })
    }

    // Create full name from first and last name
    const contactName = [firstName, lastName].filter(Boolean).join(" ") || email.split("@")[0]

    // Ensure the contact exists in Zoho Books
    const contact = await ensureBooksContactByEmail(email, contactName, company || undefined)

    console.log(`Lead converted to Books contact: ${contact.contact_id} (${email})`)

    return NextResponse.json({ 
      message: "Lead successfully converted to Books contact",
      contact: {
        contact_id: contact.contact_id,
        contact_name: contact.contact_name,
        email: contact.email,
        company_name: contact.company_name
      }
    }, { status: 200 })

  } catch (error) {
    console.error("Lead conversion webhook error:", error)
    return NextResponse.json({ 
      error: "Failed to process lead conversion",
      message: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}
