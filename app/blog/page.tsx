import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogHero } from "@/components/sections/blog-hero"
import { BlogGrid } from "@/components/sections/blog-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog - ALC All Logistics Cargo",
  description: "Latest news, insights, and updates from the logistics industry.",
}

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <BlogHero />
        <BlogGrid />
      </main>
      <Footer />
    </>
  )
}
