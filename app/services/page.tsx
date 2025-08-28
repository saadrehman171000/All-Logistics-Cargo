import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ServicesHero } from "@/components/sections/services-hero"
import { ServicesGrid } from "@/components/sections/services-grid"
import { ServicesCTA } from "@/components/sections/services-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services - ALC All Logistics Cargo",
  description:
    "Comprehensive logistics services including air freight, ocean freight, warehousing, and customs clearance.",
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pt-28 sm:pt-32 md:pt-36">
        <ServicesHero />
        <ServicesGrid />
        <ServicesCTA />
      </main>
      <Footer />
    </>
  )
}
