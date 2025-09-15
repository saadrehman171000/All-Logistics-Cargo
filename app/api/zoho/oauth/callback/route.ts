export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");

  if (!code) {
    return Response.json({ error: "No code provided" }, { status: 400 });
  }

  try {
    // Exchange code for access + refresh tokens
    const form = new URLSearchParams({
      grant_type: "authorization_code",
      client_id: process.env.ZOHO_CLIENT_ID ?? "",
      client_secret: process.env.ZOHO_CLIENT_SECRET ?? "",
      redirect_uri: `${url.origin}/api/zoho/oauth/callback`,
      code,
    });

    const response = await fetch("https://accounts.zoho.com/oauth/v2/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Zoho token exchange failed:", errorText);
      return Response.json({ error: "Failed to exchange code" }, { status: 500 });
    }

    const { access_token, refresh_token, expires_in } = await response.json();

    // 👉 Store refresh_token securely in DB for future use
    // For now, just return it
    return Response.json({ access_token, refresh_token, expires_in }, { status: 200 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    console.error("Zoho callback error:", message);
    return Response.json({ error: "Failed to exchange code" }, { status: 500 });
  }
}
