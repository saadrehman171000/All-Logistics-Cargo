import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { LogisticsChallenges } from "@/components/sections/logistics-challenges"
import { Services } from "@/components/sections/services"
import { ALCTradeHub } from "@/components/sections/alc-tradehub"
import { ExportTradingAdvantage } from "@/components/sections/export-trading-advantage"
import { IndustriesServed } from "@/components/sections/industries-served"
import { CustomerPortal } from "@/components/sections/customer-portal"
import { Testimonials } from "@/components/sections/testimonials"
import { CTA } from "@/components/sections/cta"
import { ContactForm } from "@/components/sections/contact-form"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <Hero />
        <LogisticsChallenges />
        <Services />
        <ALCTradeHub />
        <ExportTradingAdvantage />
        <IndustriesServed />
        <CustomerPortal />
        <Testimonials />
        <CTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
