# 🚀 Complete Zoho Books Integration Setup Guide

This guide will walk you through setting up the complete Zoho Books integration with your logistics website.

## 📋 Prerequisites

- Zoho CRM account with API access
- Zoho Books account with API access
- Next.js application deployed (for webhook URLs)

## 🔧 Step 1: Environment Variables Setup

Create/update your `.env.local` file with the following variables:

```bash
# Zoho OAuth Configuration
ZOHO_CLIENT_ID=your_client_id_here
ZOHO_CLIENT_SECRET=your_client_secret_here
ZOHO_REFRESH_TOKEN=your_refresh_token_here

# Zoho API URLs (adjust for your region)
ZOHO_ACCOUNTS_URL=https://accounts.zoho.com
ZOHO_APIS_URL=https://www.zohoapis.com

# Zoho Books Configuration
ZOHO_BOOKS_ORG_ID=your_books_organization_id
ZOHO_BOOKS_BASE_URL=https://www.zohoapis.com/books/v3

# Webhook Security (optional but recommended)
ZOHO_WEBHOOK_SECRET=your_webhook_secret_key
```

## 🔑 Step 2: Zoho OAuth Setup

### 2.1 Create Zoho Application

1. Go to [Zoho Developer Console](https://api-console.zoho.com/)
2. Click "Add Client" → "Server-based Applications"
3. Fill in your application details:
   - **Client Name**: Your App Name
   - **Homepage URL**: `https://yourdomain.com`
   - **Authorized Redirect URIs**: `https://yourdomain.com/api/zoho/oauth/callback`

### 2.2 Get Client Credentials

After creating the app, note down:
- **Client ID** → `ZOHO_CLIENT_ID`
- **Client Secret** → `ZOHO_CLIENT_SECRET`

### 2.3 Generate Refresh Token

1. Visit the authorization URL (replace `YOUR_CLIENT_ID`):
```
https://accounts.zoho.com/oauth/v2/auth?scope=ZohoCRM.modules.ALL,ZohoBooks.fullaccess.all&client_id=YOUR_CLIENT_ID&response_type=code&redirect_uri=https://yourdomain.com/api/zoho/oauth/callback&access_type=offline
```

2. Authorize the application and copy the authorization code from the callback URL

3. Exchange the code for a refresh token using your callback endpoint or manually via API

## 📚 Step 3: Zoho Books Organization Setup

### 3.1 Get Organization ID

1. Log into [Zoho Books](https://books.zoho.com/)
2. Go to Settings → Organization Profile
3. Copy the **Organization ID** → `ZOHO_BOOKS_ORG_ID`

### 3.2 Configure Books Settings

1. **Enable API Access**: Settings → Preferences → API → Enable
2. **Set up Tax Rates**: Settings → Taxes (if you need tax calculations)
3. **Configure Items**: Items → Add your standard service items

## 🔗 Step 4: Webhook Configuration

### 4.1 CRM Webhooks

Set up webhooks in Zoho CRM for automatic synchronization:

#### Lead Conversion Webhook
- **Module**: Leads
- **Event**: Lead Converted
- **URL**: `https://yourdomain.com/api/zoho/crm/lead-conversion`
- **Method**: POST
- **Format**: JSON

#### Deal Closure Webhook
- **Module**: Deals
- **Event**: Deal Updated (Stage = "Closed Won")
- **URL**: `https://yourdomain.com/api/zoho/crm/webhook`
- **Method**: POST
- **Format**: JSON

### 4.2 Books Webhooks

Set up webhooks in Zoho Books for status updates:

1. Go to Settings → Webhooks in Zoho Books
2. Add webhooks for:

#### Invoice Status Updates
- **Events**: Invoice Paid, Invoice Overdue
- **URL**: `https://yourdomain.com/api/zoho/books/webhook`
- **Method**: POST

#### Estimate Status Updates
- **Events**: Estimate Accepted, Estimate Declined
- **URL**: `https://yourdomain.com/api/zoho/books/webhook`
- **Method**: POST

## 🧪 Step 5: Testing Your Integration

### 5.1 Test API Endpoints

Use your dashboard at `https://yourdomain.com/dashboard` (admin/admin123) to test:

1. **Create Customer**: Test with a valid email
2. **Create Estimate**: Test with sample line items
3. **Create Invoice**: Test invoice generation

### 5.2 Test Webhooks

#### Test CRM Webhook
```bash
curl -X POST https://yourdomain.com/api/zoho/crm/webhook \
  -H "Content-Type: application/json" \
  -d '{
    "stage": "Closed Won",
    "customer_email": "test@example.com",
    "deal_name": "Test Shipment",
    "amount": 1000,
    "items": [{"name": "Freight Service", "price": 1000, "qty": 1}]
  }'
```

#### Test Lead Conversion Webhook
```bash
curl -X POST https://yourdomain.com/api/zoho/crm/lead-conversion \
  -H "Content-Type: application/json" \
  -d '{
    "event": "lead.converted",
    "email": "test@example.com",
    "first_name": "John",
    "last_name": "Doe",
    "company": "Test Company"
  }'
```

## 🔄 Step 6: Data Flow Verification

### Expected Flow:

1. **Website Form Submission** → Creates Lead in CRM
2. **Lead Conversion in CRM** → Creates Contact in Books
3. **Deal "Closed Won" in CRM** → Creates Invoice in Books
4. **Invoice Paid in Books** → Webhook notification to your system

### Verification Checklist:

- [ ] Website forms create CRM leads
- [ ] CRM lead conversion creates Books contacts
- [ ] Deal closure creates Books invoices
- [ ] Dashboard displays all data correctly
- [ ] Webhooks are receiving and processing correctly

## 🚨 Troubleshooting

### Common Issues:

1. **Token Expired**: Check refresh token and OAuth setup
2. **Organization ID Invalid**: Verify Books organization ID
3. **Webhook Not Firing**: Check webhook URLs and SSL certificates
4. **Permission Denied**: Verify API scopes and user permissions

### Debug Steps:

1. Check server logs for detailed error messages
2. Test API endpoints individually
3. Verify webhook payloads match expected format
4. Use Zoho's API testing tools

## 🔒 Security Best Practices

1. **Use HTTPS**: All webhook URLs must use HTTPS
2. **Verify Webhooks**: Implement signature verification
3. **Rate Limiting**: Implement rate limiting on webhook endpoints
4. **Environment Variables**: Never commit secrets to version control
5. **Regular Token Rotation**: Rotate refresh tokens periodically

## 📊 Monitoring & Maintenance

### What to Monitor:

- API rate limits and usage
- Webhook delivery success rates
- Data synchronization accuracy
- Error rates and response times

### Regular Maintenance:

- Review and clean up test data
- Update API scopes as needed
- Monitor Zoho service status
- Backup critical configuration

## 🎯 Next Steps

After completing this setup:

1. **Customize Workflows**: Adapt webhooks to your business processes
2. **Add Notifications**: Set up email/SMS notifications for key events
3. **Reporting**: Build custom reports using the integrated data
4. **Automation**: Add more automation rules based on your needs

## 📞 Support

If you encounter issues:

1. Check Zoho API documentation
2. Review server logs for detailed errors
3. Test individual components in isolation
4. Contact Zoho support for API-specific issues

---

**🎉 Congratulations!** Your Zoho Books integration is now complete and ready for production use.
