import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { AboutHero } from "@/components/sections/about-hero"
import { CompanyStory } from "@/components/sections/company-story"
import { CultureSection } from "@/components/sections/culture-section"
import { TeamSection } from "@/components/sections/team-section"
import { AboutCTA } from "@/components/sections/about-cta"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us - ALC All Logistics Cargo",
  description: "Learn about our company story, mission, and experienced team of logistics professionals.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <AboutHero />
        <CompanyStory />
        <CultureSection />
        <TeamSection />
        <AboutCTA />
      </main>
      <Footer />
    </>
  )
}
