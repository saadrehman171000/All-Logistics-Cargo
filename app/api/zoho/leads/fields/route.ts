async function getAccessToken(request: Request): Promise<string | null> {
  const authHeader = request.headers.get("authorization");

  if (authHeader) {
    if (authHeader.startsWith("Zoho-oauthtoken ")) {
      return authHeader.replace("Zoho-oauthtoken ", "").trim();
    }
    if (authHeader.startsWith("Bearer ")) {
      return authHeader.replace("Bearer ", "").trim();
    }
  }

  if (process.env.ZOHO_ACCESS_TOKEN) {
    return process.env.ZOHO_ACCESS_TOKEN;
  }

  const refreshToken = process.env.ZOHO_REFRESH_TOKEN;
  const clientId = process.env.ZOHO_CLIENT_ID;
  const clientSecret = process.env.ZOHO_CLIENT_SECRET;
  const accountsBase = process.env.ZOHO_ACCOUNTS_BASE || "https://accounts.zoho.com";

  if (!refreshToken || !clientId || !clientSecret) {
    return null;
  }

  try {
    const form = new URLSearchParams({
      grant_type: "refresh_token",
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
    });

    const resp = await fetch(`${accountsBase}/oauth/v2/token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error("Zoho refresh token exchange failed:", text);
      return null;
    }

    const data: any = await resp.json();
    return data.access_token ?? null;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Zoho refresh flow error:", message);
    return null;
  }
}

export async function GET(request: Request) {
  const token = await getAccessToken(request);

  if (!token) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const apiBase = process.env.ZOHO_API_BASE || "https://www.zohoapis.com";

  try {
    const resp = await fetch(`${apiBase}/crm/v3/settings/fields?module=Leads`, {
      method: "GET",
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        Accept: "application/json",
      },
    });

    if (!resp.ok) {
      const text = await resp.text();
      console.error("Zoho fields fetch failed:", text);
      return Response.json(
        { error: "Failed to fetch fields" },
        { status: resp.status }
      );
    }

    const data: any = await resp.json();
    const fields = Array.isArray(data?.fields) ? data.fields : [];
    const customFields = fields.filter((f: any) => f && f.custom_field === true);

    return Response.json({ fields: customFields }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Zoho fields route error:", message);
    return Response.json({ error: "Unexpected error" }, { status: 500 });
  }
}


