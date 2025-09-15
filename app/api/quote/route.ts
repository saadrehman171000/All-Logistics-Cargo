import { type NextRequest, NextResponse } from "next/server"
import { createZohoLead, splitName } from "@/lib/zoho"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Record<string, unknown>

    const companyName = String(body.companyName ?? "").trim()
    const contactName = String(body.contactName ?? "").trim()
    const email = String(body.email ?? "").trim()
    const phone = String(body.phone ?? "").trim()
    const serviceType = String(body.serviceType ?? "").trim()
    const origin = String(body.origin ?? "").trim()
    const destination = String(body.destination ?? "").trim()
    const cargoType = String(body.cargoType ?? "").trim()
    const weight = String(body.weight ?? "").trim()
    const specialRequirements = String(body.specialRequirements ?? "").trim()

    if (!contactName || !email || !companyName) {
      return NextResponse.json({ error: "Missing required fields: contactName, email, companyName" }, { status: 400 })
    }

    const { firstName, lastName } = splitName(contactName)

    const descriptionParts = [
      specialRequirements && `Special Requirements: ${specialRequirements}`,
      serviceType && `Service Type: ${serviceType}`,
      origin && `Origin: ${origin}`,
      destination && `Destination: ${destination}`,
      cargoType && `Cargo Type: ${cargoType}`,
      weight && `Weight: ${weight}`,
    ].filter(Boolean)

    const zohoPayload = {
      Company: companyName,
      Last_Name: lastName || "Contact",
      First_Name: firstName,
      Email: email,
      Phone: phone,
      Lead_Source: "Website Quote",
      Description: descriptionParts.join("    |    "),
      Service_Type: serviceType || undefined,
      Origin: origin || undefined,
      Destination: destination || undefined,
      Cargo_Type: cargoType || undefined,
      Weight: weight || undefined,
      Additional_Information: specialRequirements || undefined,
    }

    const result = await createZohoLead(zohoPayload)

    return NextResponse.json({ message: "Quote submitted and synced to CRM", zoho: result }, { status: 200 })
  } catch (error) {
    console.error("Quote form error:", error)
    return NextResponse.json({ error: "Failed to submit quote" }, { status: 500 })
  }
}


