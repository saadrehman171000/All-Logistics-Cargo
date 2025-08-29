import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogPost } from "@/components/sections/blog-post"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog Post - ALC All Logistics Cargo",
  description: "Latest insights and updates from the logistics industry.",
}

export default function BlogPostPage() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <BlogPost />
      </main>
      <Footer />
    </>
  )
}
