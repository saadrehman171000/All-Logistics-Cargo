"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { TrackHero } from "@/components/sections/track-hero"
import { TrackingForm } from "@/components/sections/tracking-form"
import { TrackingTimeline } from "@/components/sections/tracking-timeline"

type ShipmentType = "air" | "sea" | "land"

export default function TrackPage() {
  const [trackingData, setTrackingData] = useState<{
    trackingNumber: string
    shipmentType: ShipmentType
    realData?: any
  } | null>(null)

  const handleTrackingResult = (trackingNumber: string, shipmentType: ShipmentType, realData?: any) => {
    setTrackingData({ trackingNumber, shipmentType, realData })
  }

  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <TrackHero />
        <TrackingForm onTrackingResult={handleTrackingResult} />
        <TrackingTimeline 
          shipmentType={trackingData?.shipmentType || "air"} 
          trackingNumber={trackingData?.trackingNumber}
          realData={trackingData?.realData}
        />
      </main>
      <Footer />
    </>
  )
}
