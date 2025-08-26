import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Hero } from "@/components/sections/hero"
import { Services } from "@/components/sections/services"
import { WhyChooseALC } from "@/components/sections/why-choose-alc"
import { Trust } from "@/components/sections/trust"
import { Testimonials } from "@/components/sections/testimonials"
import { CTA } from "@/components/sections/cta"

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="pt-28 md:pt-32">
        <Hero />
        <Services />
        <WhyChooseALC />
        <Trust />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
