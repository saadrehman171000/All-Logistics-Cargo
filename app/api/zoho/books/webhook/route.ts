import { NextResponse } from "next/server"

// Zoho Books webhook for invoice/estimate status updates
// This webhook receives notifications when invoices are paid, estimates are accepted, etc.
// Example payload shapes:
// Invoice paid: { "event": "invoice.paid", "invoice_id": "123", "status": "paid", "customer_email": "..." }
// Estimate accepted: { "event": "estimate.accepted", "estimate_id": "456", "status": "accepted", "customer_email": "..." }

type WebhookEvent = {
  event: string
  invoice_id?: string
  estimate_id?: string
  status: string
  customer_email?: string
  customer_name?: string
  total?: number
  payment_date?: string
  [key: string]: unknown
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WebhookEvent
    const { event, invoice_id, estimate_id, status, customer_email } = body

    console.log(`Books webhook received: ${event} - ${status}`)

    // Handle different event types
    switch (event) {
      case "invoice.paid":
      case "invoice.payment_received":
        if (invoice_id) {
          await handleInvoicePaid(invoice_id, body)
        }
        break

      case "invoice.overdue":
        if (invoice_id) {
          await handleInvoiceOverdue(invoice_id, body)
        }
        break

      case "estimate.accepted":
        if (estimate_id) {
          await handleEstimateAccepted(estimate_id, body)
        }
        break

      case "estimate.declined":
        if (estimate_id) {
          await handleEstimateDeclined(estimate_id, body)
        }
        break

      default:
        console.log(`Unhandled Books webhook event: ${event}`)
    }

    return NextResponse.json({ 
      message: "Webhook processed successfully",
      event,
      status 
    }, { status: 200 })

  } catch (error) {
    console.error("Books webhook error:", error)
    return NextResponse.json({ 
      error: "Failed to process Books webhook",
      message: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}

async function handleInvoicePaid(invoiceId: string, data: WebhookEvent) {
  console.log(`Invoice ${invoiceId} has been paid`)
  
  // Here you could:
  // 1. Update your local database with payment status
  // 2. Send confirmation email to customer
  // 3. Trigger fulfillment processes
  // 4. Update CRM deal status
  // 5. Send notifications to your team
  
  // Example: Update CRM deal if you have the mapping
  // await updateCRMDealStatus(data.customer_email, "Paid")
}

async function handleInvoiceOverdue(invoiceId: string, data: WebhookEvent) {
  console.log(`Invoice ${invoiceId} is overdue`)
  
  // Here you could:
  // 1. Send overdue payment reminders
  // 2. Update customer status in CRM
  // 3. Trigger collection processes
  // 4. Notify accounting team
}

async function handleEstimateAccepted(estimateId: string, data: WebhookEvent) {
  console.log(`Estimate ${estimateId} has been accepted`)
  
  // Here you could:
  // 1. Automatically convert estimate to invoice
  // 2. Update CRM opportunity status
  // 3. Trigger project initiation
  // 4. Send welcome/onboarding emails
}

async function handleEstimateDeclined(estimateId: string, data: WebhookEvent) {
  console.log(`Estimate ${estimateId} has been declined`)
  
  // Here you could:
  // 1. Update CRM opportunity status
  // 2. Trigger follow-up sequences
  // 3. Analyze decline reasons
  // 4. Send feedback requests
}
