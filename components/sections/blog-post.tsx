"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, ArrowLeft, Share2, Linkedin, Twitter, Facebook } from "lucide-react"

interface BlogPostProps {
  post: {
    title: string
    excerpt: string
    author: string
    date: string
    readTime: string
    category: string
    image: string
    content: string
  }
}

export function BlogPost({ post }: BlogPostProps) {
  return (
    <article>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-brand-navy to-brand-deep text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={post.image || "/placeholder.svg?height=600&width=1200"}
            alt={post.title}
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/80 to-brand-navy/60" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link href="/blog" className="inline-flex items-center text-brand-aqua hover:text-white mb-6 group">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Blog
            </Link>

            <div className="mb-6">
              <span className="bg-brand-teal text-white px-4 py-2 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>

            <h1 className="font-heading text-3xl md:text-5xl font-bold mb-6 leading-tight">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-6 text-white/80 mb-6">
              <div className="flex items-center space-x-2">
                <User size={18} />
                <span>{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={18} />
                <span>{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={18} />
                <span>{post.readTime}</span>
              </div>
            </div>

            <p className="text-xl text-white/90 leading-relaxed">{post.excerpt}</p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div
                className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-brand-navy prose-p:text-brand-navy/80 prose-p:leading-relaxed prose-a:text-brand-teal prose-a:no-underline hover:prose-a:underline prose-strong:text-brand-navy"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-1"
            >
              <div className="sticky top-32 space-y-8">
                {/* Share */}
                <div className="bg-brand-offwhite rounded-xl p-6">
                  <h3 className="font-heading font-bold text-brand-navy mb-4 flex items-center">
                    <Share2 className="mr-2 h-5 w-5" />
                    Share Article
                  </h3>
                  <div className="flex space-x-3">
                    <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                      <Linkedin size={18} />
                    </button>
                    <button className="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                      <Twitter size={18} />
                    </button>
                    <button className="w-10 h-10 bg-blue-800 text-white rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors">
                      <Facebook size={18} />
                    </button>
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-brand-navy to-brand-deep text-white rounded-xl p-6">
                  <h3 className="font-heading font-bold mb-3">Need Logistics Support?</h3>
                  <p className="text-white/90 text-sm mb-4">
                    Get expert advice and customized solutions for your supply chain challenges.
                  </p>
                  <Button variant="teal" size="sm" asChild className="w-full">
                    <Link href="/contact">Contact Our Experts</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </article>
  )
}
