#!/usr/bin/env node

/**
 * Test script for Zoho CRM to Books webhook automation
 * 
 * Usage:
 * node test-webhook.js [webhook-url]
 * 
 * Example:
 * node test-webhook.js http://localhost:3000/api/zoho/crm/webhook
 * node test-webhook.js https://yourdomain.com/api/zoho/crm/webhook
 */

const https = require('https');
const http = require('http');
const { URL } = require('url');

// Test payloads
const testPayloads = {
  // Standard Zoho CRM webhook format (will fetch deal details from CRM)
  zoho_standard: {
    module: "Deals",
    operation: "update",
    resource_uri: "https://www.zohoapis.com/crm/v2/Deals/123456789",
    ids: ["123456789"]
  },

  // Legacy/custom format with all data included
  legacy_format: {
    event: "deal.updated",
    stage: "Closed Won",
    deal_name: "Test Logistics Contract",
    amount: 2500,
    customer_email: "test@example.com",
    customer_name: "John Test",
    company_name: "Test Logistics Inc",
    items: [
      {
        name: "Ocean Freight Service",
        price: 2000,
        qty: 1,
        tax: 7.5
      },
      {
        name: "Documentation Fee",
        price: 500,
        qty: 1,
        tax: 7.5
      }
    ],
    shipping: 100
  },

  // Simple format with just deal amount
  simple_format: {
    stage: "Closed Won",
    deal_name: "Simple Test Deal",
    amount: 1000,
    customer_email: "simple@test.com",
    customer_name: "Simple Test Customer"
  },

  // Test with missing email (should fail)
  missing_email: {
    stage: "Closed Won",
    deal_name: "No Email Deal",
    amount: 1000,
    customer_name: "No Email Customer"
  },

  // Test with wrong stage (should be ignored)
  wrong_stage: {
    stage: "Qualification",
    deal_name: "Wrong Stage Deal",
    amount: 1000,
    customer_email: "wrong@stage.com"
  }
};

async function testWebhook(webhookUrl, payloadName, payload) {
  return new Promise((resolve, reject) => {
    const url = new URL(webhookUrl);
    const isHttps = url.protocol === 'https:';
    const client = isHttps ? https : http;
    
    const postData = JSON.stringify(payload);
    
    const options = {
      hostname: url.hostname,
      port: url.port || (isHttps ? 443 : 80),
      path: url.pathname + url.search,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
        'User-Agent': 'Webhook-Test-Script/1.0'
      }
    };

    console.log(`\n🧪 Testing: ${payloadName}`);
    console.log(`📤 Payload:`, JSON.stringify(payload, null, 2));
    
    const req = client.request(options, (res) => {
      let responseData = '';
      
      res.on('data', (chunk) => {
        responseData += chunk;
      });
      
      res.on('end', () => {
        try {
          const jsonResponse = JSON.parse(responseData);
          console.log(`📥 Response (${res.statusCode}):`, JSON.stringify(jsonResponse, null, 2));
          
          if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log(`✅ Success: ${payloadName}`);
          } else {
            console.log(`⚠️  Warning: ${payloadName} - Status ${res.statusCode}`);
          }
          
          resolve({
            status: res.statusCode,
            response: jsonResponse,
            success: res.statusCode >= 200 && res.statusCode < 300
          });
        } catch (e) {
          console.log(`📥 Raw Response (${res.statusCode}):`, responseData);
          resolve({
            status: res.statusCode,
            response: responseData,
            success: res.statusCode >= 200 && res.statusCode < 300
          });
        }
      });
    });

    req.on('error', (error) => {
      console.log(`❌ Error: ${payloadName} -`, error.message);
      reject(error);
    });

    req.write(postData);
    req.end();
  });
}

async function runTests() {
  const webhookUrl = process.argv[2] || 'http://localhost:3000/api/zoho/crm/webhook';
  
  console.log('🚀 Starting Webhook Automation Tests');
  console.log(`🎯 Target URL: ${webhookUrl}`);
  console.log('=' .repeat(60));

  const results = [];
  
  // Test each payload
  for (const [name, payload] of Object.entries(testPayloads)) {
    try {
      const result = await testWebhook(webhookUrl, name, payload);
      results.push({ name, ...result });
      
      // Wait a bit between tests
      await new Promise(resolve => setTimeout(resolve, 1000));
    } catch (error) {
      results.push({ 
        name, 
        status: 0, 
        response: error.message, 
        success: false 
      });
    }
  }

  // Summary
  console.log('\n' + '=' .repeat(60));
  console.log('📊 Test Results Summary');
  console.log('=' .repeat(60));
  
  const successful = results.filter(r => r.success).length;
  const total = results.length;
  
  results.forEach(result => {
    const icon = result.success ? '✅' : '❌';
    console.log(`${icon} ${result.name.padEnd(20)} - Status: ${result.status}`);
  });
  
  console.log(`\n🎯 Success Rate: ${successful}/${total} (${Math.round(successful/total*100)}%)`);
  
  if (successful === total) {
    console.log('🎉 All tests passed! Your webhook automation is working correctly.');
  } else {
    console.log('⚠️  Some tests failed. Check the responses above for details.');
  }

  console.log('\n💡 Tips:');
  console.log('- Make sure your environment variables are set correctly');
  console.log('- Check that your Zoho OAuth tokens are valid');
  console.log('- Verify your Zoho Books organization ID is correct');
  console.log('- For the "zoho_standard" test, you need a real deal ID in CRM');
}

// Handle command line usage
if (require.main === module) {
  if (process.argv.includes('--help') || process.argv.includes('-h')) {
    console.log(`
Zoho CRM to Books Webhook Test Script

Usage: node test-webhook.js [webhook-url]

Arguments:
  webhook-url    The webhook endpoint URL to test (default: http://localhost:3000/api/zoho/crm/webhook)

Examples:
  node test-webhook.js
  node test-webhook.js http://localhost:3000/api/zoho/crm/webhook
  node test-webhook.js https://yourdomain.com/api/zoho/crm/webhook

Test Cases:
  - zoho_standard: Standard Zoho CRM webhook format
  - legacy_format: Custom format with detailed items
  - simple_format: Simple format with just amount
  - missing_email: Test error handling (missing email)
  - wrong_stage: Test filtering (wrong stage)
`);
    process.exit(0);
  }

  runTests().catch(console.error);
}

module.exports = { testWebhook, testPayloads };
