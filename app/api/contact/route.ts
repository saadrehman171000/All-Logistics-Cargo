import { type NextRequest, NextResponse } from "next/server"
import { createZohoLead, splitName } from "@/lib/zoho"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Record<string, unknown>

    // Basic validation
    const name = String(body.name ?? "").trim()
    const email = String(body.email ?? "").trim()
    const phone = String(body.phone ?? "").trim()
    const company = String(body.company ?? "").trim()
    const origin = String(body.origin ?? "").trim()
    const destination = String(body.destination ?? "").trim()
    const cargoType = String(body.cargoType ?? "").trim()
    const weight = String(body.weight ?? "").trim()
    const message = String(body.message ?? "").trim()

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields: name and email" }, { status: 400 })
    }

    const { firstName, lastName } = splitName(name)

    // Map to Zoho Lead fields
    const descriptionParts = [
      message && `Message: ${message}`,
      origin && `Origin: ${origin}`,
      destination && `Destination: ${destination}`,
      cargoType && `Cargo Type: ${cargoType}`,
      weight && `Business Size/Weight: ${weight}`,
    ].filter(Boolean)

    const zohoPayload = {
      Company: company || "Individual",
      Last_Name: lastName || "Contact",
      First_Name: firstName,
      Email: email,
      Phone: phone,
      Lead_Source: "Website Contact",
      Description: descriptionParts.join(" | "),
      Origin: origin || undefined,
      Destination: destination || undefined,
      Cargo_Type: cargoType || undefined,
      Business_Size: weight || undefined,
      Additional_Information: message || undefined,
    }

    const result = await createZohoLead(zohoPayload)

    return NextResponse.json({ message: "Submitted and synced to CRM", zoho: result }, { status: 200 })
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to submit form" }, { status: 500 })
  }
}
