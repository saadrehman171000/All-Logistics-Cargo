import type React from "react"
import type { Metadata } from "next"
import { Inter, Manrope } from "next/font/google"
import "./globals.css"
import { WelcomePageProvider } from "@/components/welcome-page-provider"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "ALC - All Logistics Cargo | Streamlining Logistics for Seamless Operations",
  description:
    "Professional logistics and cargo services with 25+ years of experience. Air freight, ocean freight, warehousing, and customs solutions.",
  keywords: "logistics, cargo, freight, shipping, warehousing, customs, air freight, ocean freight",
  authors: [{ name: "All Logistics Cargo" }],
  creator: "All Logistics Cargo",
  publisher: "All Logistics Cargo",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://alllogisticscargo.com"),
  openGraph: {
    title: "ALC - All Logistics Cargo",
    description: "Professional logistics and cargo services with 25+ years of experience.",
    url: "https://alllogisticscargo.com",
    siteName: "All Logistics Cargo",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "ALC - All Logistics Cargo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ALC - All Logistics Cargo",
    description: "Professional logistics and cargo services with 25+ years of experience.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} antialiased`}>
      <head>
        <link rel="icon" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
      </head>
      <body className="font-sans bg-brand-offwhite text-brand-navy min-h-screen">
        <WelcomePageProvider>
          {children}
        </WelcomePageProvider>
      </body>
    </html>
  )
}
