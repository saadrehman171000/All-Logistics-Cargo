import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Protect only the dashboard
  if (!pathname.startsWith("/dashboard")) {
    return NextResponse.next()
  }

  const authHeader = request.headers.get("authorization") || ""
  const expectedUser = "admin"
  const expectedPass = "admin123"

  if (authHeader.startsWith("Basic ")) {
    try {
      const base64 = authHeader.replace("Basic ", "").trim()
      const decoded = Buffer.from(base64, "base64").toString("utf8")
      const [user, pass] = decoded.split(":")
      if (user === expectedUser && pass === expectedPass) {
        return NextResponse.next()
      }
    } catch {
      // fallthrough to unauthorized
    }
  }

  return new NextResponse("Unauthorized", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="Dashboard"',
    },
  })
}

export const config = {
  matcher: ["/dashboard/:path*"],
}


