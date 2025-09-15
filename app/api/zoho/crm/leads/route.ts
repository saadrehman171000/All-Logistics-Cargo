import { NextResponse } from "next/server"
import { getZohoAccessToken } from "@/lib/zoho"

function getApisBaseUrl(): string {
  return process.env.ZOHO_APIS_URL?.trim() || "https://www.zohoapis.com"
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get("page") || 1)
    const perPage = Number(url.searchParams.get("per_page") || 20)
    const fields = url.searchParams.get("fields") || "Company,Last_Name,First_Name,Email,Phone,Lead_Source,Status,Created_Time,Modified_Time,Owner"

    const accessToken = await getZohoAccessToken()
    const apiBase = getApisBaseUrl()

    const leadsUrl = new URL(`${apiBase}/crm/v2/Leads`)
    leadsUrl.searchParams.set("page", String(page))
    leadsUrl.searchParams.set("per_page", String(perPage))
    if (fields) leadsUrl.searchParams.set("fields", fields)

    const res = await fetch(leadsUrl.toString(), {
      method: "GET",
      headers: {
        Authorization: `Zoho-oauthtoken ${accessToken}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    })

    const json = await res.json().catch(async () => ({ message: await res.text() }))
    if (!res.ok) {
      return NextResponse.json({ error: "Failed to fetch leads", detail: json }, { status: 500 })
    }
    return NextResponse.json(json, { status: 200 })
  } catch (error) {
    console.error("list leads error:", error)
    return NextResponse.json({ error: "Failed to list leads" }, { status: 500 })
  }
}


