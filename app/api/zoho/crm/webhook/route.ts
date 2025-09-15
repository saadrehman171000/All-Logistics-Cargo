import { NextResponse } from "next/server"
import { ensureBooksContactByEmail, createBooksInvoice, emailBooksInvoice, type BooksLineItem, getZohoAccessToken } from "@/lib/zoho"

// Zoho CRM Webhook Handler for Deal Closure Automation
// This webhook processes Zoho CRM notifications when deals are closed/won
// and automatically creates customers and invoices in Zoho Books

type ZohoCRMWebhookPayload = {
  // Standard Zoho CRM webhook fields
  module?: string
  operation?: string
  resource_uri?: string
  ids?: string[]
  
  // Deal-specific fields (from Zoho CRM API)
  Deal_Name?: string
  Stage?: string
  Amount?: number
  Closing_Date?: string
  Account_Name?: {
    name?: string
    id?: string
  }
  Contact_Name?: {
    name?: string
    id?: string
    email?: string
  }
  Owner?: {
    name?: string
    id?: string
    email?: string
  }
  
  // Custom fields that might be present
  Customer_Email?: string
  Contact_Email?: string
  Description?: string
  
  // Legacy/custom format support
  event?: string
  stage?: string
  deal_stage?: string
  deal_name?: string
  amount?: number
  customer_email?: string
  email?: string
  items?: Array<{
    name: string
    price: number
    qty: number
    tax?: number
  }>
  shipping?: number
}

export async function POST(request: Request) {
  // To get query params from the request URL:
  const { searchParams } = new URL(request.url)
  try {
    console.log("CRM Webhook received")
    
    // Check if request has content
    const contentType = request.headers.get('content-type')
    console.log("Content-Type:", contentType)
    
    let body: any = {}
    console.log("Params", searchParams)
    
    // Handle different content types
    if (contentType?.includes('application/json')) {
      // Handle JSON payload
      const rawBody = await request.text()
      console.log("Raw JSON body:", rawBody)
      
      if (!rawBody || rawBody.trim() === '') {
        console.log("Empty JSON body received")
        return NextResponse.json({ message: "Empty body received" }, { status: 400 })
      }
      
      try {
        body = JSON.parse(rawBody)
      } catch (parseError) {
        console.log("JSON parse error:", parseError)
        return NextResponse.json({ 
          message: "Invalid JSON in request body",
          error: parseError instanceof Error ? parseError.message : 'Unknown parse error'
        }, { status: 400 })
      }
    } else if (contentType?.includes('application/x-www-form-urlencoded')) {
      // Handle form-encoded payload (what Zoho is sending)
      console.log("Processing form-encoded data")
      const formData = await request.formData()
      
      // Convert FormData to regular object
      for (const [key, value] of formData.entries()) {
        body[key] = value
      }
      console.log("Form data converted to object")
    } else {
      // Handle query parameters as fallback
      console.log("Using query parameters")
      for (const [key, value] of searchParams.entries()) {
        body[key] = value
      }
    }
    
    console.log("Parsed body:", body);
    console.log("Webhook payload:", JSON.stringify(body, null, 2))

    // Handle Zoho CRM standard webhook format
    if (body.module === "Deals" && body.operation && body.ids?.length) {
      return await handleZohoCRMDealWebhook(body)
    }

    // Handle legacy/custom format (what we're receiving)
    if (body.deal_id || body.deal_name) {
      return await handleLegacyDealWebhook(body)
    }

    return NextResponse.json({ message: "Webhook received but no handler matched" }, { status: 200 })
    
  } catch (error) {
    console.error("CRM webhook error:", error)
    return NextResponse.json({ 
      error: "Failed to process webhook",
      message: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}

async function handleZohoCRMDealWebhook(payload: ZohoCRMWebhookPayload) {
  const { operation, ids } = payload
  
  // Only process deal updates and inserts
  if (!["update", "insert"].includes(operation || "")) {
    return NextResponse.json({ 
      message: `Ignored: operation ${operation} not relevant for automation` 
    }, { status: 200 })
  }

  const dealId = ids?.[0]
  if (!dealId) {
    return NextResponse.json({ error: "No deal ID provided" }, { status: 400 })
  }

  // Fetch deal details from Zoho CRM
  const dealDetails = await fetchDealFromCRM(dealId)
  
  // Check if deal is closed won
  const stage = dealDetails.Stage?.toLowerCase() || ""
  if (!["closed won", "won", "closed-won"].includes(stage)) {
    return NextResponse.json({ 
      message: `Ignored: Deal stage "${dealDetails.Stage}" is not Closed Won` 
    }, { status: 200 })
  }

  return await processDealClosure(dealDetails)
}

async function handleLegacyDealWebhook(payload: any) {
  console.log("Processing legacy deal webhook with payload:", payload)
  
  // Extract deal information from the payload
  const dealData = {
    id: payload.deal_id,
    name: payload.deal_name,
    amount: payload.deal_amount,
    closeDate: payload.deal_close_date,
    owner: payload.deal_owner,
    ownerId: payload.deal_owner_id,
    accountId: payload.account_id,
    accountName: payload.account_name,
    stage: payload.deal_stage || payload.Stage || "Unknown"
  }
  
  console.log("Extracted deal data:", dealData)
  
  // Check if we have minimum required data
  if (!dealData.id) {
    return NextResponse.json({ 
      error: "No deal ID found in payload" 
    }, { status: 400 })
  }
  
  // For now, let's process all deals (you can add stage filtering later)
  console.log(`Processing deal: ${dealData.name} (${dealData.id}) - Stage: ${dealData.stage}`)
  
  // Check if deal is closed won (if stage info is available)
  const stage = String(dealData.stage).trim().toLowerCase()
  if (stage && !["closed won", "won", "closed-won", "unknown"].includes(stage)) {
    return NextResponse.json({ 
      message: `Ignored: Deal stage "${dealData.stage}" is not Closed Won` 
    }, { status: 200 })
  }

  // Merge raw payload so downstream extractors can find fields like customer_emai, etc.
  return await processDealClosure({ ...payload, ...dealData })
}

async function fetchDealFromCRM(dealId: string) {
  const accessToken = await getZohoAccessToken()
  const baseUrl = process.env.ZOHO_APIS_URL?.trim() || "https://www.zohoapis.com"
  
  const response = await fetch(`${baseUrl}/crm/v2/Deals/${dealId}`, {
    headers: {
      "Authorization": `Zoho-oauthtoken ${accessToken}`,
      "Content-Type": "application/json"
    },
    cache: "no-store"
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch deal ${dealId}: ${response.status}`)
  }

  const data = await response.json()
  return data.data?.[0] || {}
}

async function processDealClosure(dealData: any) {
  console.log("Processing deal closure:", dealData)
  
  // Extract customer information
  const customerEmail = extractCustomerEmail(dealData)
  const customerName = extractCustomerName(dealData)
  const companyName = extractCompanyName(dealData)
  
  if (!customerEmail) {
    return NextResponse.json({ 
      error: "Cannot process deal: No customer email found" 
    }, { status: 400 })
  }

  // Create or find customer in Zoho Books
  console.log(`Creating/finding customer: ${customerEmail}`)
  const contact = await ensureBooksContactByEmail(customerEmail, customerName, companyName)
  
  // Prepare invoice line items
  const lineItems = prepareLineItems(dealData)
  if (!lineItems.length) {
    return NextResponse.json({ 
      error: "Cannot create invoice: No line items found" 
    }, { status: 400 })
  }

  // Create invoice in Zoho Books
  console.log(`Creating invoice for customer: ${contact.contact_id}`)
  const invoice = await createBooksInvoice({
    customer_id: contact.contact_id,
    line_items: lineItems,
    shipping_charge: dealData.shipping || dealData.Shipping_Charge,
    custom_body_params: {
      reference_number: dealData.Deal_Name || dealData.deal_name,
      notes: `Auto-generated from CRM Deal: ${dealData.Deal_Name || dealData.deal_name}`,
      terms: "Payment due within 30 days",
    },
    send_on_create: true,
  })

  console.log("Invoice created successfully:", invoice.invoice_id)
  
  // Fallback: explicitly email invoice if not emailed during creation
  if (invoice?.invoice_id && invoice?.is_emailed !== true) {
    try {
      await emailBooksInvoice(invoice.invoice_id, { to_mail_ids: [customerEmail] })
      console.log("Invoice emailed explicitly:", invoice.invoice_id)
    } catch (e) {
      console.warn("Explicit invoice email failed:", e)
    }
  }
  
  return NextResponse.json({ 
    success: true,
    message: "Deal processed successfully",
    customer: {
      contact_id: contact.contact_id,
      email: customerEmail,
      name: customerName
    },
    invoice: {
      invoice_id: invoice.invoice_id,
      invoice_number: invoice.invoice_number,
      total: invoice.total,
      status: invoice.status
    }
  }, { status: 200 })
}

function extractCustomerEmail(dealData: any): string {
  const candidates: Array<unknown> = [
    dealData.Contact_Name?.email,
    dealData.Customer_Email,
    dealData.Contact_Email,
    dealData.customer_email,
    dealData.customer_emai, // handle misspelling observed in payload
    dealData.customerEmail,
    dealData["account_email:"], // handle odd key with colon
    dealData.account_email,
    dealData.email,
    dealData.contact_email,
  ]
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  for (const value of candidates) {
    const str = typeof value === "string" ? value.trim() : ""
    if (str && emailRegex.test(str)) return str
  }
  return ""
}

function extractCustomerName(dealData: any): string {
  if (dealData.customer_name) return String(dealData.customer_name)
  if (dealData.customer) return String(dealData.customer)
  if (dealData.Contact_Name?.name) return String(dealData.Contact_Name.name)
  if (dealData.Account_Name?.name) return String(dealData.Account_Name.name)
  const firstName = (dealData.First_Name || "").trim()
  const lastName = (dealData.Last_Name || "").trim()
  if (firstName || lastName) return `${firstName} ${lastName}`.trim()
  // Avoid using deal owner as customer name to prevent emailing owner
  return "Customer"
}

function extractCompanyName(dealData: any): string {
  return (
    dealData.Account_Name?.name ||
    dealData.Company ||
    dealData.company_name ||
    dealData.account_name ||
    dealData.accountName ||
    ""
  ).trim()
}

function prepareLineItems(dealData: any): BooksLineItem[] {
  // If items are explicitly provided (custom format)
  if (Array.isArray(dealData.items) && dealData.items.length > 0) {
    return dealData.items.map((item: any) => ({
      name: String(item.name || "Service"),
      rate: Number(item.price || item.rate || 0),
      quantity: Number(item.qty || item.quantity || 1),
      tax_percentage: item.tax != null ? Number(item.tax) : undefined,
    }))
  }

  // Create line item from deal amount
  const amount = Number(dealData.Amount || dealData.amount || dealData.deal_amount || 0)
  if (amount <= 0) {
    return []
  }

  const serviceName = dealData.Deal_Name || dealData.deal_name || "Logistics Service"
  
  return [{
    name: serviceName,
    rate: amount,
    quantity: 1,
    tax_percentage: 7.5 // Default tax rate, can be customized
  }]
}


