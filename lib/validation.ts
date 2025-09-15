// Validation utilities for Zoho integration

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email.trim())
}

export function validatePhone(phone: string): boolean {
  // Basic phone validation - adjust regex based on your requirements
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''))
}

export function sanitizeString(input: string, maxLength: number = 255): string {
  return input.trim().substring(0, maxLength)
}

export function validateLineItems(items: any[]): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!Array.isArray(items) || items.length === 0) {
    errors.push("At least one line item is required")
    return { valid: false, errors }
  }

  items.forEach((item, index) => {
    if (!item.name || typeof item.name !== 'string') {
      errors.push(`Item ${index + 1}: name is required`)
    }
    
    if (typeof item.rate !== 'number' || item.rate < 0) {
      errors.push(`Item ${index + 1}: rate must be a positive number`)
    }
    
    if (typeof item.quantity !== 'number' || item.quantity <= 0) {
      errors.push(`Item ${index + 1}: quantity must be a positive number`)
    }
  })

  return { valid: errors.length === 0, errors }
}

export function validateCustomerData(data: any): { valid: boolean; errors: string[] } {
  const errors: string[] = []
  
  if (!data.email || !validateEmail(data.email)) {
    errors.push("Valid email is required")
  }
  
  if (!data.name || typeof data.name !== 'string' || data.name.trim().length < 2) {
    errors.push("Name must be at least 2 characters long")
  }
  
  if (data.phone && !validatePhone(data.phone)) {
    errors.push("Invalid phone number format")
  }

  return { valid: errors.length === 0, errors }
}

export function validateWebhookSignature(payload: string, signature: string, secret: string): boolean {
  // Implement webhook signature verification
  // This is crucial for security - verify that webhooks are actually from Zoho
  const crypto = require('crypto')
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex')
  
  return crypto.timingSafeEqual(
    Buffer.from(signature, 'hex'),
    Buffer.from(expectedSignature, 'hex')
  )
}
