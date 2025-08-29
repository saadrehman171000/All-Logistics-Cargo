"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock, ArrowRight, User } from "lucide-react"

const blogPosts = [
  {
    id: "logistics-trends-2025",
    slug: "logistics-trends-2025",
    title: "Logistics Trends That Will Shape 2025",
    excerpt: "Discover the key logistics trends that will transform the industry in 2025, from AI-powered optimization to sustainable shipping solutions.",
    author: "ALC Team",
    date: "2025-01-15",
    readTime: "5 min read",
    category: "Industry Insights",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&h=600&fit=crop",
    featured: true,
  },
  {
    id: "export-trading-guide",
    slug: "export-trading-guide",
    title: "Complete Guide to Export Trading in 2025",
    excerpt: "Navigate the complexities of international trade with our comprehensive guide to export trading, compliance, and market expansion strategies.",
    author: "ALC Team",
    date: "2025-01-10",
    readTime: "8 min read",
    category: "Export Trading",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    featured: false,
  },
  {
    id: "supply-chain-optimization",
    slug: "supply-chain-optimization",
    title: "Supply Chain Optimization Strategies for 2025",
    excerpt: "Learn proven strategies to optimize your supply chain, reduce costs, and improve efficiency in today's dynamic business environment.",
    author: "ALC Team",
    date: "2025-01-05",
    readTime: "6 min read",
    category: "Supply Chain",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop",
    featured: false,
  },
  {
    id: "sustainable-logistics",
    slug: "sustainable-logistics",
    title: "Sustainable Logistics: Green Solutions for Modern Business",
    excerpt: "Explore eco-friendly logistics practices that reduce environmental impact while maintaining efficiency and cost-effectiveness.",
    author: "ALC Team",
    date: "2025-01-03",
    readTime: "6 min read",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=600&fit=crop",
    featured: false,
  },
  {
    id: "customs-compliance-guide",
    slug: "customs-compliance-guide",
    title: "Complete Guide to International Customs Compliance",
    excerpt: "Navigate complex customs regulations with confidence using our comprehensive guide to international trade compliance.",
    author: "ALC Team",
    date: "2025-01-01",
    readTime: "8 min read",
    category: "Compliance",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    featured: false,
  },
  {
    id: "warehouse-automation",
    slug: "warehouse-automation",
    title: "The Future of Warehouse Automation",
    excerpt: "How AI and robotics are transforming warehouse operations and what it means for the logistics industry.",
    author: "ALC Team",
    date: "2024-12-28",
    readTime: "5 min read",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop",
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
                    src={featuredPost.image}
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
                    href={`/blog/${featuredPost.slug}`}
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
                    src={post.image}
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
                      href={`/blog/${post.slug}`}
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
