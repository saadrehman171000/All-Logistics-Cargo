import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ContactHero } from "@/components/sections/contact-hero"
import { ContactForm } from "@/components/sections/contact-form"
import { ContactInfo } from "@/components/sections/contact-info"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us - ALC All Logistics Cargo",
  description: "Get in touch with our logistics experts for quotes and inquiries.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <ContactHero />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </main>
      <Footer />
    </>
  )
}
