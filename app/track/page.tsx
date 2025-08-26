import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TrackHero } from "@/components/sections/track-hero"
import { TrackingForm } from "@/components/sections/tracking-form"
import { TrackingTimeline } from "@/components/sections/tracking-timeline"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Track Shipment - ALC All Logistics Cargo",
  description: "Track your shipments and get real-time updates on delivery status.",
}

export default function TrackPage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <TrackHero />
        <TrackingForm />
        <TrackingTimeline />
      </main>
      <Footer />
    </>
  )
}
