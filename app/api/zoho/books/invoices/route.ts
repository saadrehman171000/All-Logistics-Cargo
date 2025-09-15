import { NextResponse } from "next/server"
import { getZohoAccessToken } from "@/lib/zoho"

function getBooksBaseUrl(): string {
  return process.env.ZOHO_BOOKS_BASE_URL?.trim() || "https://www.zohoapis.com/books/v3"
}

function getOrgId(): string {
  const orgId = process.env.ZOHO_BOOKS_ORG_ID?.trim()
  if (!orgId) throw new Error("Missing ZOHO_BOOKS_ORG_ID")
  return orgId
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get("page") || 1)
    const perPage = Number(url.searchParams.get("per_page") || 20)
    const status = url.searchParams.get("status")?.trim() // e.g., "paid", "unpaid", etc.
    const customerName = url.searchParams.get("customer_name")?.trim()

    const accessToken = await getZohoAccessToken()
    const base = getBooksBaseUrl()
    const orgId = getOrgId()

    const apiUrl = new URL(`${base}/invoices`)
    apiUrl.searchParams.set("organization_id", orgId)
    apiUrl.searchParams.set("page", String(page))
    apiUrl.searchParams.set("per_page", String(perPage))
    if (status) apiUrl.searchParams.set("status", status)
    if (customerName) apiUrl.searchParams.set("customer_name", customerName)

    const res = await fetch(apiUrl.toString(), {
      method: "GET",
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        "Content-Type": "application/json",
        "X-com-zoho-books-organizationid": orgId,
      },
      cache: "no-store",
    })

    const json = await res.json().catch(async () => ({ message: await res.text() }))
    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch invoices", detail: json }, { status: 500 })
    }
    return NextResponse.json(json, { status: 200 })
  } catch (error) {
    console.error("list invoices error:", error)
    return NextResponse.json({ error: "Failed to list invoices" }, { status: 500 })
  }
}


