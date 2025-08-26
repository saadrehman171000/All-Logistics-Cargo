import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogPost } from "@/components/sections/blog-post"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

// Sample blog posts data
const blogPosts = {
  "supply-chain-resilience-2024": {
    title: "Building Supply Chain Resilience in 2024",
    excerpt:
      "Discover key strategies for creating robust supply chains that can withstand global disruptions and maintain operational continuity.",
    author: "Sarah Chen",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Strategy",
    image: "/blog-supply-chain-resilience.png",
    content: `
      <p>In today's interconnected global economy, supply chain resilience has become more critical than ever. Recent global events have highlighted the vulnerabilities in traditional supply chain models, making it essential for businesses to adopt more robust and flexible approaches.</p>
      
      <h2>Understanding Supply Chain Resilience</h2>
      <p>Supply chain resilience refers to the ability of a supply chain to prepare for, respond to, and recover from disruptions while maintaining operational continuity. This involves building redundancy, flexibility, and adaptability into every aspect of the supply chain.</p>
      
      <h2>Key Strategies for Building Resilience</h2>
      <h3>1. Diversification of Suppliers</h3>
      <p>Relying on a single supplier or geographic region creates significant risk. Successful companies are diversifying their supplier base across multiple regions and building relationships with backup suppliers.</p>
      
      <h3>2. Investment in Technology</h3>
      <p>Advanced analytics, AI, and IoT technologies provide real-time visibility into supply chain operations, enabling faster response to disruptions and better decision-making.</p>
      
      <h3>3. Flexible Logistics Networks</h3>
      <p>Building flexibility into transportation and warehousing operations allows companies to quickly adapt to changing conditions and reroute shipments when necessary.</p>
      
      <h2>The Role of Partnerships</h2>
      <p>Strong partnerships with logistics providers like ALC are essential for building resilient supply chains. Experienced logistics partners bring expertise, global networks, and the flexibility needed to navigate disruptions effectively.</p>
      
      <h2>Looking Ahead</h2>
      <p>As we move through 2024, companies that invest in supply chain resilience will be better positioned to handle future disruptions and maintain competitive advantage in an uncertain world.</p>
    `,
  },
  "air-freight-trends": {
    title: "Air Freight Market Trends and Predictions",
    excerpt: "An in-depth analysis of current air freight market conditions and what to expect in the coming months.",
    author: "Michael Thompson",
    date: "2024-01-12",
    readTime: "4 min read",
    category: "Market Analysis",
    image: "/blog-air-freight-trends.png",
    content: `
      <p>The air freight industry continues to evolve rapidly, driven by changing consumer demands, technological advances, and global economic conditions. Understanding these trends is crucial for businesses that rely on air cargo services.</p>
      
      <h2>Current Market Conditions</h2>
      <p>The air freight market has shown remarkable resilience, with capacity gradually returning to pre-pandemic levels. However, the landscape has fundamentally changed, with new priorities and operational models emerging.</p>
      
      <h2>Key Trends Shaping the Industry</h2>
      <h3>E-commerce Growth</h3>
      <p>The continued expansion of e-commerce is driving demand for faster delivery times, making air freight an increasingly important component of the logistics mix.</p>
      
      <h3>Sustainability Focus</h3>
      <p>Airlines and logistics providers are investing heavily in sustainable aviation fuels and more efficient aircraft to reduce their environmental impact.</p>
      
      <h3>Digital Transformation</h3>
      <p>The adoption of digital technologies is accelerating, with real-time tracking, automated booking systems, and AI-powered optimization becoming standard.</p>
      
      <h2>Predictions for 2024</h2>
      <p>We expect to see continued growth in air freight volumes, particularly in the Asia-Pacific region. Capacity constraints may lead to selective rate increases, making it important for shippers to secure reliable partnerships with experienced providers.</p>
    `,
  },
}

type Props = {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    return {
      title: "Post Not Found - ALC Blog",
    }
  }

  return {
    title: `${post.title} - ALC Blog`,
    description: post.excerpt,
  }
}

export default function BlogPostPage({ params }: Props) {
  const post = blogPosts[params.slug as keyof typeof blogPosts]

  if (!post) {
    notFound()
  }

  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24">
        <BlogPost post={post} />
      </main>
      <Footer />
    </>
  )
}
