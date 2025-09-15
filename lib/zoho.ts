// Minimal Zoho CRM helper for obtaining access tokens and creating Leads

type ZohoTokenResponse = {
  access_token: string
  expires_in?: number
  api_domain?: string
  token_type?: string
};

type ZohoCreateResponse = {
  data?: Array<{
    code: string
    details?: Record<string, unknown>
    message?: string
    status?: string
  }>
};

function getAccountsBaseUrl(): string {
  return process.env.ZOHO_ACCOUNTS_URL?.trim() || "https://accounts.zoho.com";
}

function getApisBaseUrl(): string {
  return process.env.ZOHO_APIS_URL?.trim() || "https://www.zohoapis.com";
}

export async function getZohoAccessToken(): Promise<string> {
  const clientId = process.env.ZOHO_CLIENT_ID;
  const clientSecret = process.env.ZOHO_CLIENT_SECRET;
  const refreshToken = process.env.ZOHO_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Missing Zoho OAuth env vars (ZOHO_CLIENT_ID/SECRET/REFRESH_TOKEN)");
  }

  const form = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: clientId,
    client_secret: clientSecret,
    refresh_token: refreshToken,
  });

  const res = await fetch(`${getAccountsBaseUrl()}/oauth/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: form.toString(),
    cache: "no-store",
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`Zoho token refresh failed: ${res.status} ${errorText}`);
  }

  const tokenJson = (await res.json()) as ZohoTokenResponse;
  if (!tokenJson.access_token) {
    throw new Error("Zoho token refresh returned no access_token");
  }
  return tokenJson.access_token;
}

export type CreateLeadInput = {
  Company?: string
  Last_Name: string
  First_Name?: string
  Email?: string
  Phone?: string
  Description?: string
  Lead_Source?: string
  [key: string]: unknown
};

export async function createZohoLead(input: CreateLeadInput): Promise<ZohoCreateResponse> {
  const accessToken = await getZohoAccessToken();

  const payload = {
    data: [input],
    trigger: ["approval", "workflow", "blueprint"],
  };

  const res = await fetch(`${getApisBaseUrl()}/crm/v2/Leads`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Zoho-oauthtoken ${accessToken}`,
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  });

  const json = (await res.json()) as ZohoCreateResponse;
  if (!res.ok) {
    const detail = JSON.stringify(json);
    throw new Error(`Zoho Lead create failed: ${res.status} ${detail}`);
  }
  return json;
}

export function splitName(fullName: string): { firstName?: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 0) return { lastName: "Unknown" };
  if (parts.length === 1) return { lastName: parts[0] };
  const lastName = parts.pop() as string;
  const firstName = parts.join(" ");
  return { firstName, lastName };
}


// ----------------------- Zoho Books Helpers -----------------------

type ZohoBooksCommonResponse<T> = {
  code?: number
  message?: string
  [key: string]: unknown
} & T

function getZohoBooksBaseUrl(): string {
  // Default to global Zoho APIs domain for server-side requests
  return process.env.ZOHO_BOOKS_BASE_URL?.trim() || "https://www.zohoapis.com/books/v3"
}

function getZohoBooksOrganizationId(): string {
  const orgId = process.env.ZOHO_BOOKS_ORG_ID?.trim()
  if (!orgId) {
    throw new Error("Missing ZOHO_BOOKS_ORG_ID in environment")
  }
  return orgId
}

async function zohoBooksFetch<T = unknown>(
  path: string,
  init: RequestInit & { query?: Record<string, string | number | boolean> } = {}
): Promise<ZohoBooksCommonResponse<T>> {
  const accessToken = await getZohoAccessToken()
  const baseUrl = getZohoBooksBaseUrl()
  const orgId = getZohoBooksOrganizationId()

  const url = new URL(path.startsWith("http") ? path : `${baseUrl}${path}`)
  // Ensure organization id is always present as query param
  url.searchParams.set("organization_id", orgId)
  if (init.query) {
    for (const [k, v] of Object.entries(init.query)) {
      url.searchParams.set(k, String(v))
    }
  }

  const res = await fetch(url.toString(), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Zoho-oauthtoken ${accessToken}`,
      "X-com-zoho-books-organizationid": orgId,
      ...(init.headers || {}),
    },
    cache: "no-store",
  })

  const json = (await res.json().catch(async () => ({ message: await res.text() }))) as ZohoBooksCommonResponse<T>
  if (!res.ok) {
    const detail = typeof json === "object" ? JSON.stringify(json) : String(json)
    throw new Error(`Zoho Books request failed: ${res.status} ${detail}`)
  }
  return json
}

export type ZohoBooksContact = {
  contact_id: string
  contact_name?: string
  company_name?: string
  email?: string
  [key: string]: unknown
}

export async function findBooksContactByEmail(email: string): Promise<ZohoBooksContact | null> {
  if (!email) return null
  const resp = await zohoBooksFetch<{ contacts?: ZohoBooksContact[] }>("/contacts", {
    method: "GET",
    query: { email },
  })
  const contacts = (resp as any).contacts as ZohoBooksContact[] | undefined
  return contacts && contacts.length > 0 ? contacts[0] : null
}

export async function findBooksContactByName(name: string): Promise<ZohoBooksContact | null> {
  const trimmed = name?.trim()
  if (!trimmed) return null
  const candidateQueryParams = [
    { key: "customer_name", value: trimmed },
    { key: "contact_name", value: trimmed },
    { key: "name", value: trimmed },
    { key: "search_text", value: trimmed },
  ] as const
  for (const qp of candidateQueryParams) {
    try {
      const resp = await zohoBooksFetch<{ contacts?: ZohoBooksContact[] }>("/contacts", {
        method: "GET",
        query: { [qp.key]: qp.value } as any,
      })
      const contacts = (resp as any).contacts as ZohoBooksContact[] | undefined
      if (contacts && contacts.length > 0) {
        const exact = contacts.find((c) => (c.contact_name || "").trim() === trimmed || (c.company_name || "").trim() === trimmed)
        return exact || contacts[0]
      }
    } catch {
      // try next strategy
    }
  }
  return null
}

export async function createBooksContact(input: {
  contact_name: string
  company_name?: string
  email?: string
  phone?: string
}): Promise<ZohoBooksContact> {
  const resp = await zohoBooksFetch<{ contact?: ZohoBooksContact }>("/contacts", {
    method: "POST",
    body: JSON.stringify({ contact_name: input.contact_name, company_name: input.company_name, email: input.email, phone: input.phone }),
  })
  const contact = (resp as any).contact as ZohoBooksContact | undefined
  if (!contact) throw new Error("Zoho Books create contact returned no contact")
  return contact
}

export async function ensureBooksContactByEmail(email: string, fallbackName?: string, companyName?: string): Promise<ZohoBooksContact> {
  const existing = await findBooksContactByEmail(email)
  if (existing) return existing
  const name = (fallbackName?.trim() || (email?.split("@")[0] ?? "Customer")).trim()
  // Try finding by name to avoid duplicates before creating
  const byName = await findBooksContactByName(name)
  if (byName) return byName
  try {
    return await createBooksContact({ contact_name: name, company_name: companyName, email })
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error)
    // Zoho error code 3062 indicates duplicate customer name
    if (/3062/.test(message) || /already exists/i.test(message)) {
      const found = await findBooksContactByName(name)
      if (found) return found
    }
    throw error
  }
}

export type BooksLineItem = {
  name: string
  rate: number
  quantity: number
  tax_percentage?: number
}

export async function createBooksEstimate(params: {
  customer_id: string
  line_items: BooksLineItem[]
  shipping_charge?: number
  custom_body_params?: Record<string, unknown>
}): Promise<any> {
  const payload: Record<string, unknown> = {
    customer_id: params.customer_id,
    line_items: params.line_items.map((li) => ({
      description: li.name,
      rate: li.rate,
      quantity: li.quantity,
      ...(li.tax_percentage != null ? { tax_percentage: li.tax_percentage } : {}),
    })),
  }
  if (typeof params.shipping_charge === "number") payload.shipping_charge = params.shipping_charge
  if (params.custom_body_params) Object.assign(payload, params.custom_body_params)
  const resp = await zohoBooksFetch<{ estimate?: any }>("/estimates", {
    method: "POST",
    body: JSON.stringify(payload),
  })
  return (resp as any).estimate
}

export async function createBooksInvoice(params: {
  customer_id: string
  line_items: BooksLineItem[]
  shipping_charge?: number
  custom_body_params?: Record<string, unknown>
  send_on_create?: boolean
}): Promise<any> {
  const payload: Record<string, unknown> = {
    customer_id: params.customer_id,
    line_items: params.line_items.map((li) => ({
      description: li.name,
      rate: li.rate,
      quantity: li.quantity,
      ...(li.tax_percentage != null ? { tax_percentage: li.tax_percentage } : {}),
    })),
  }
  if (typeof params.shipping_charge === "number") payload.shipping_charge = params.shipping_charge
  if (params.custom_body_params) Object.assign(payload, params.custom_body_params)
  const resp = await zohoBooksFetch<{ invoice?: any }>("/invoices", {
    method: "POST",
    body: JSON.stringify(payload),
    query: params.send_on_create ? { send: true } : undefined,
  })
  return (resp as any).invoice
}



export async function markBooksInvoiceAsSent(invoiceId: string): Promise<any> {
  if (!invoiceId) throw new Error("invoiceId is required")
  return zohoBooksFetch(`/invoices/${invoiceId}/status/sent`, {
    method: "POST",
  })
}

export type EmailInvoiceParams = {
  to_mail_ids?: string[]
  cc_mail_ids?: string[]
  subject?: string
  body?: string
  send_from_org_email_id?: boolean
  from_address_id?: string
  send_customer_statement?: boolean
  send_attachment?: boolean
}

export async function emailBooksInvoice(invoiceId: string, params?: EmailInvoiceParams): Promise<any> {
  if (!invoiceId) throw new Error("invoiceId is required")
  return zohoBooksFetch(`/invoices/${invoiceId}/email`, {
    method: "POST",
    body: params ? JSON.stringify(params) : undefined,
  })
}
