import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { ExportTradingAdvantage } from "@/components/sections/export-trading-advantage"
import { WhyChooseALC } from "@/components/sections/why-choose-alc"
import { IndustriesServed } from "@/components/sections/industries-served"
import { GlobalReach } from "@/components/sections/global-reach"
import { CustomerPortal } from "@/components/sections/customer-portal"
import { Trust } from "@/components/sections/trust"
import { Testimonials } from "@/components/sections/testimonials"
import { CTA } from "@/components/sections/cta"
import { ContactForm } from "@/components/sections/contact-form"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <Hero />
        <Services />
        <ExportTradingAdvantage />
        <WhyChooseALC />
        <IndustriesServed />
        <GlobalReach />
        <CustomerPortal />
        <Trust />
        <Testimonials />
        <CTA />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
