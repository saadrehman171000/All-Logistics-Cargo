import { type NextRequest, NextResponse } from "next/server"
import { createZohoLead, splitName } from "@/lib/zoho"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Record<string, unknown>

    // General Fields
    const companyName = String(body.companyName ?? "").trim()
    const contactName = String(body.contactName ?? "").trim()
    const email = String(body.email ?? "").trim()
    const phone = String(body.phone ?? "").trim()
    const pickupLocation = String(body.pickupLocation ?? "").trim()
    const destination = String(body.destination ?? "").trim()
    const commodity = String(body.commodity ?? "").trim()
    const truckingNeeded = String(body.truckingNeeded ?? "").trim()
    const hazardous = String(body.hazardous ?? "").trim()
    const specialRequirements = String(body.specialRequirements ?? "").trim()
    const specialRequirementsDetails = String(body.specialRequirementsDetails ?? "").trim()
    const volume = String(body.volume ?? "").trim()
    const basePricing = String(body.basePricing ?? "").trim()
    const numberOfContainersShipments = String(body.numberOfContainersShipments ?? "").trim()
    
    // Load Type
    const loadType = String(body.loadType ?? "").trim()
    
    // FCL Fields
    const fclSizeAndNumber = String(body.fclSizeAndNumber ?? "").trim()
    const fclWeight = String(body.fclWeight ?? "").trim()
    
    // LCL Fields
    const lclNumberOfPallets = String(body.lclNumberOfPallets ?? "").trim()
    const lclWeightsDimensions = String(body.lclWeightsDimensions ?? "").trim()
    const lclHsCode = String(body.lclHsCode ?? "").trim()
    const lclNmfcCode = String(body.lclNmfcCode ?? "").trim()

    if (!contactName || !email || !companyName) {
      return NextResponse.json({ error: "Missing required fields: contactName, email, companyName" }, { status: 400 })
    }

    const { firstName, lastName } = splitName(contactName)

    // Build description with all relevant fields
    const descriptionParts = [
      pickupLocation && `Pickup Location: ${pickupLocation}`,
      destination && `Destination: ${destination}`,
      commodity && `Commodity: ${commodity}`,
      volume && `Volume: ${volume}`,
      truckingNeeded && `Trucking Needed: ${truckingNeeded}`,
      hazardous && `Hazardous: ${hazardous}`,
      specialRequirements === "yes" && specialRequirementsDetails && `Special Requirements: ${specialRequirementsDetails}`,
      loadType && `Load Type: ${loadType}`,
      loadType === "FCL" && fclSizeAndNumber && `Container Size/Number: ${fclSizeAndNumber}`,
      loadType === "FCL" && fclWeight && `Weight: ${fclWeight}`,
      loadType === "LCL" && lclNumberOfPallets && `Number of Pallets: ${lclNumberOfPallets}`,
      loadType === "LCL" && lclWeightsDimensions && `Weights/Dimensions: ${lclWeightsDimensions}`,
      loadType === "LCL" && lclHsCode && `HS Code: ${lclHsCode}`,
      loadType === "LCL" && lclNmfcCode && `NMFC Code: ${lclNmfcCode}`,
    ].filter(Boolean)

    const zohoPayload = {
      // Standard Zoho fields
      Company: companyName,
      Last_Name: lastName || "Contact",
      First_Name: firstName,
      Email: email,
      Phone: phone,
      Lead_Source: "Website Quote",
      Description: descriptionParts.join(" | "),
      
      // Custom fields - using exact Zoho API names from your CRM
      companyName: companyName || undefined,
      contactName: contactName || undefined,
      pickupLocation: pickupLocation || undefined,
      destination1: destination || undefined, // Note: Zoho API name is "destination1"
      commodity: commodity || undefined,
      truckingNeeded: truckingNeeded || undefined,
      hazardous: hazardous || undefined, // ✅ Fixed!
      specialRequirements: specialRequirements === "yes" ? specialRequirementsDetails : "No",
      volume: volume || undefined,
      basePricing: basePricing || undefined,
      numberOfContainersShipments: numberOfContainersShipments || undefined,
      loadType: loadType || undefined,
      fclSizeAndNumber: fclSizeAndNumber || undefined,
      fclWeight: fclWeight || undefined,
      lclNumberOfPallets: lclNumberOfPallets || undefined,
      lclWeightsDimensions: lclWeightsDimensions || undefined,
      lclHsCode: lclHsCode || undefined,
      lclNmfcCode: lclNmfcCode || undefined,
    }

    const result = await createZohoLead(zohoPayload)

    return NextResponse.json({ message: "Quote submitted and synced to CRM", zoho: result }, { status: 200 })
  } catch (error) {
    console.error("Quote form error:", error)
    return NextResponse.json({ error: "Failed to submit quote" }, { status: 500 })
  }
}


