# Zoho CRM to Books Automation - Webhook Setup Guide

This guide explains how to set up automatic customer creation and invoice generation in Zoho Books when deals are closed in Zoho CRM using webhooks.

## Overview

When a deal is marked as "Closed Won" in Zoho CRM, the system will automatically:
1. Extract customer information from the deal
2. Create or find the customer in Zoho Books
3. Generate an invoice with the deal details
4. Send the invoice to the customer

## Prerequisites

### Environment Variables Required

Make sure these environment variables are set in your `.env.local` file:

```env
# Zoho OAuth Configuration
ZOHO_CLIENT_ID=your_zoho_client_id
ZOHO_CLIENT_SECRET=your_zoho_client_secret
ZOHO_REFRESH_TOKEN=your_zoho_refresh_token

# Zoho API URLs (optional, defaults provided)
ZOHO_ACCOUNTS_URL=https://accounts.zoho.com
ZOHO_APIS_URL=https://www.zohoapis.com

# Zoho Books Configuration
ZOHO_BOOKS_ORG_ID=your_zoho_books_organization_id
ZOHO_BOOKS_BASE_URL=https://www.zohoapis.com/books/v3
```

### Zoho OAuth Setup

If you haven't set up OAuth yet, follow the `ZOHO_SETUP_GUIDE.md` file in your project root.

## Webhook Endpoints

### 1. CRM Deal Closure Webhook
**URL:** `https://yourdomain.com/api/zoho/crm/webhook`
**Method:** POST

This endpoint handles Zoho CRM webhooks when deals are updated or created.

### 2. Books Status Webhook (Optional)
**URL:** `https://yourdomain.com/api/zoho/books/webhook`
**Method:** POST

This endpoint handles Zoho Books webhooks for invoice status updates.

## Setting Up Zoho CRM Webhooks

### Step 1: Access Zoho CRM Settings

1. Log into your Zoho CRM account
2. Go to **Setup** → **Developer Space** → **Webhooks**
3. Click **Create Webhook**

### Step 2: Configure the Webhook

**Basic Information:**
- **Webhook Name:** Deal Closure to Books Automation
- **Webhook URL:** `https://yourdomain.com/api/zoho/crm/webhook`
- **Method:** POST

**Trigger Configuration:**
- **Module:** Deals
- **Trigger Event:** On Update
- **Condition:** Stage equals "Closed Won" (or your equivalent stage name)

**Advanced Settings:**
- **Content Type:** application/json
- **Authentication:** None (we handle authentication via the webhook payload)

### Step 3: Test the Webhook

You can test the webhook by:

1. Creating a test deal in Zoho CRM
2. Moving it to "Closed Won" stage
3. Checking your application logs for webhook processing

## Webhook Payload Formats

### Standard Zoho CRM Webhook Format

```json
{
  "module": "Deals",
  "operation": "update",
  "resource_uri": "https://www.zohoapis.com/crm/v2/Deals/123456789",
  "ids": ["123456789"]
}
```

When this format is received, the system will:
1. Fetch the full deal details from Zoho CRM using the deal ID
2. Process the deal if the stage is "Closed Won"

### Custom/Legacy Format Support

The webhook also supports custom payload formats:

```json
{
  "event": "deal.updated",
  "stage": "Closed Won",
  "deal_name": "ACME Logistics Contract",
  "amount": 5000,
  "customer_email": "john@acme.com",
  "customer_name": "John Smith",
  "company_name": "ACME Corporation",
  "items": [
    {
      "name": "Ocean Freight Service",
      "price": 4000,
      "qty": 1,
      "tax": 7.5
    },
    {
      "name": "Customs Clearance",
      "price": 1000,
      "qty": 1,
      "tax": 7.5
    }
  ],
  "shipping": 200
}
```

## Data Mapping

### Customer Information Extraction

The system extracts customer information in this priority order:

**Email:**
1. `Contact_Name.email` (from CRM deal)
2. `Customer_Email` (custom field)
3. `Contact_Email` (custom field)
4. `customer_email` (legacy format)
5. `email` (legacy format)

**Name:**
1. `Contact_Name.name` (from CRM deal)
2. `First_Name` + `Last_Name` (from CRM deal)
3. `customer_name` (legacy format)
4. Derived from email if no name found

**Company:**
1. `Account_Name.name` (from CRM deal)
2. `Company` (custom field)
3. `company_name` (legacy format)

### Invoice Line Items

**From Deal Amount:**
- Creates a single line item with the deal name and total amount
- Default tax rate: 7.5% (configurable in code)

**From Custom Items Array:**
- Uses provided items with individual pricing and quantities
- Supports per-item tax rates

## Invoice Configuration

### Default Settings

- **Payment Terms:** 30 days
- **Tax Rate:** 7.5% (when not specified per item)
- **Reference Number:** Deal name from CRM
- **Notes:** "Auto-generated from CRM Deal: [Deal Name]"

### Customization

You can customize invoice settings by modifying the `custom_body_params` in the webhook handler:

```typescript
custom_body_params: {
  reference_number: dealData.Deal_Name || dealData.deal_name,
  notes: `Auto-generated from CRM Deal: ${dealData.Deal_Name || dealData.deal_name}`,
  terms: "Payment due within 30 days",
  // Add more Zoho Books invoice fields as needed
}
```

## Error Handling

### Common Issues and Solutions

**1. "Missing customer email"**
- Ensure the deal has a contact with an email address
- Or add a custom field for customer email in your CRM

**2. "No line items found"**
- Ensure the deal has an amount > 0
- Or provide custom items in the webhook payload

**3. "Failed to fetch deal"**
- Check your Zoho OAuth tokens are valid
- Verify the deal ID exists in CRM

**4. "Zoho Books request failed"**
- Verify your Books organization ID is correct
- Check that your OAuth scope includes Books permissions

### Monitoring

Check your application logs for:
- Webhook reception confirmations
- Customer creation/lookup results
- Invoice creation confirmations
- Error messages with details

## Testing the Automation

### Manual Testing

1. **Create a Test Deal:**
   ```
   Deal Name: Test Logistics Service
   Amount: $1000
   Contact: test@example.com
   Stage: Qualification
   ```

2. **Move to Closed Won:**
   - Change the stage to "Closed Won"
   - Save the deal

3. **Verify Results:**
   - Check Zoho Books for new customer
   - Check for generated invoice
   - Review application logs

### Webhook Testing Tools

You can test webhooks locally using tools like:
- **ngrok** for local development tunneling
- **Postman** for manual webhook payload testing
- **Webhook.site** for payload inspection

### Sample Test Payload

```bash
curl -X POST https://yourdomain.com/api/zoho/crm/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "Closed Won",
    "deal_name": "Test Logistics Deal",
    "amount": 1500,
    "customer_email": "test@example.com",
    "customer_name": "Test Customer",
    "company_name": "Test Company"
  }'
```

## Security Considerations

### Webhook Security

1. **HTTPS Only:** Always use HTTPS for webhook URLs
2. **IP Whitelisting:** Consider whitelisting Zoho's webhook IPs
3. **Payload Validation:** The webhook validates required fields
4. **Error Logging:** Sensitive data is not logged in errors

### OAuth Token Security

1. **Environment Variables:** Store tokens securely in environment variables
2. **Token Refresh:** The system automatically refreshes expired tokens
3. **Scope Limitation:** Use minimal required OAuth scopes

## Troubleshooting

### Debug Mode

Enable detailed logging by adding console.log statements in the webhook handler or check your application logs.

### Common Webhook Issues

1. **Webhook Not Triggering:**
   - Verify webhook URL is accessible
   - Check Zoho CRM webhook configuration
   - Ensure deal stage matches exactly

2. **Authentication Errors:**
   - Refresh your Zoho OAuth tokens
   - Verify environment variables are set correctly

3. **Books API Errors:**
   - Check organization ID is correct
   - Verify Books permissions in OAuth scope

### Support

For additional help:
1. Check Zoho CRM webhook logs in Developer Console
2. Review Zoho Books API documentation
3. Monitor your application error logs
4. Test with simplified payloads first

## Advanced Configuration

### Custom Field Mapping

To map additional CRM fields to Books invoice fields, modify the `processDealClosure` function:

```typescript
custom_body_params: {
  reference_number: dealData.Deal_Name,
  notes: dealData.Description,
  terms: dealData.Payment_Terms,
  // Map your custom fields here
}
```

### Multi-Currency Support

If you use multiple currencies, ensure your CRM deals include currency information and modify the line items preparation accordingly.

### Integration with Other Systems

The webhook can be extended to:
- Send notifications to Slack/Teams
- Update project management tools
- Trigger fulfillment processes
- Send customer welcome emails

---

## Quick Start Checklist

- [ ] Environment variables configured
- [ ] Zoho OAuth tokens obtained
- [ ] CRM webhook created and configured
- [ ] Test deal created and moved to "Closed Won"
- [ ] Customer appears in Zoho Books
- [ ] Invoice generated successfully
- [ ] Webhook logs show successful processing

Your automation is now ready! When deals are closed in CRM, customers and invoices will be automatically created in Books.
