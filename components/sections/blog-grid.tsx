"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowRight, User } from "lucide-react"

const blogPosts = [
  {
    id: "supply-chain-resilience-2024",
    title: "Building Supply Chain Resilience in 2024",
    excerpt:
      "Discover key strategies for creating robust supply chains that can withstand global disruptions and maintain operational continuity.",
    author: "Sarah Chen",
    date: "2024-01-15",
    readTime: "5 min read",
    category: "Strategy",
    image: "/blog-supply-chain-resilience.png",
    featured: true,
  },
  {
    id: "air-freight-trends",
    title: "Air Freight Market Trends and Predictions",
    excerpt: "An in-depth analysis of current air freight market conditions and what to expect in the coming months.",
    author: "Michael Thompson",
    date: "2024-01-12",
    readTime: "4 min read",
    category: "Market Analysis",
    image: "/blog-air-freight-trends.png",
    featured: false,
  },
  {
    id: "sustainable-logistics",
    title: "Sustainable Logistics: Green Solutions for Modern Business",
    excerpt:
      "Explore eco-friendly logistics practices that reduce environmental impact while maintaining efficiency and cost-effectiveness.",
    author: "Elena Rodriguez",
    date: "2024-01-10",
    readTime: "6 min read",
    category: "Sustainability",
    image: "/blog-sustainable-logistics.png",
    featured: false,
  },
  {
    id: "customs-compliance-guide",
    title: "Complete Guide to International Customs Compliance",
    excerpt:
      "Navigate complex customs regulations with confidence using our comprehensive guide to international trade compliance.",
    author: "David Kim",
    date: "2024-01-08",
    readTime: "8 min read",
    category: "Compliance",
    image: "/blog-customs-compliance.png",
    featured: false,
  },
  {
    id: "warehouse-automation",
    title: "The Future of Warehouse Automation",
    excerpt: "How AI and robotics are transforming warehouse operations and what it means for the logistics industry.",
    author: "Amanda Foster",
    date: "2024-01-05",
    readTime: "5 min read",
    category: "Technology",
    image: "/blog-warehouse-automation.png",
    featured: false,
  },
  {
    id: "ocean-freight-optimization",
    title: "Optimizing Ocean Freight for Cost and Efficiency",
    excerpt:
      "Learn proven strategies to reduce ocean freight costs while improving delivery times and service quality.",
    author: "Robert Martinez",
    date: "2024-01-03",
    readTime: "7 min read",
    category: "Operations",
    image: "/blog-ocean-freight-optimization.png",
    featured: false,
  },
]

export function BlogGrid() {
  const featuredPost = blogPosts.find((post) => post.featured)
  const regularPosts = blogPosts.filter((post) => !post.featured)

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Post */}
        {featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <h2 className="font-heading text-2xl font-bold text-brand-navy mb-8">Featured Article</h2>
            <Card
              hover
              className="overflow-hidden border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto">
                  <img
                    src={featuredPost.image || "/placeholder.svg?height=400&width=600"}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-teal text-white px-3 py-1 rounded-full text-sm font-medium">
                      {featuredPost.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-8 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 text-brand-navy/60 text-sm mb-4">
                    <div className="flex items-center space-x-1">
                      <User size={16} />
                      <span>{featuredPost.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={16} />
                      <span>{new Date(featuredPost.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={16} />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-brand-navy mb-4">{featuredPost.title}</h3>
                  <p className="text-brand-navy/70 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                  <Link
                    href={`/blog/${featuredPost.id}`}
                    className="inline-flex items-center text-brand-teal hover:text-brand-navy font-medium group"
                  >
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Regular Posts Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h2 className="font-heading text-2xl font-bold text-brand-navy mb-8">Latest Articles</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                hover
                className="h-full overflow-hidden border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={post.image || "/placeholder.svg?height=200&width=400"}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-brand-navy text-white px-3 py-1 rounded-full text-sm font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-center space-x-4 text-brand-navy/60 text-sm mb-3">
                    <div className="flex items-center space-x-1">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-brand-navy mb-3 line-clamp-2">{post.title}</h3>
                  <p className="text-brand-navy/70 mb-4 leading-relaxed flex-grow line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-brand-navy/60 text-sm flex items-center">
                      <Clock size={14} className="mr-1" />
                      {post.readTime}
                    </span>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-flex items-center text-brand-teal hover:text-brand-navy font-medium group-hover:translate-x-1 transition-all duration-200"
                    >
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
