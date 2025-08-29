"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, User, ArrowLeft, Share2, Linkedin, Twitter, Facebook } from "lucide-react"
import { useParams } from "next/navigation"

// Sample blog posts data
const blogPosts = [
  {
    slug: "logistics-trends-2025",
    title: "Logistics Trends That Will Shape 2025",
    excerpt: "Discover the key logistics trends that will transform the industry in 2025, from AI-powered optimization to sustainable shipping solutions.",
    author: "ALC Team",
    date: "2025-01-15",
    readTime: "5 min read",
    category: "Industry Insights",
    image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=1200&h=600&fit=crop",
    content: `
      <h2>The Future of Logistics is Here</h2>
      <p>As we move into 2025, the logistics industry is experiencing unprecedented transformation. Technology, sustainability, and customer expectations are driving innovation at every level.</p>
      
      <h3>1. AI-Powered Route Optimization</h3>
      <p>Artificial intelligence is revolutionizing how we plan and execute logistics operations. Machine learning algorithms can now predict delays, optimize routes, and reduce costs with remarkable accuracy.</p>
      
      <h3>2. Sustainable Shipping Solutions</h3>
      <p>Environmental concerns are pushing companies to adopt eco-friendly logistics practices. From electric vehicles to carbon-neutral shipping options, sustainability is no longer optional.</p>
      
      <h3>3. Real-Time Visibility</h3>
      <p>Customers demand complete transparency in their shipments. Real-time tracking and predictive analytics are becoming standard features that enhance customer satisfaction.</p>
      
      <h2>What This Means for Your Business</h2>
      <p>Staying ahead of these trends is crucial for maintaining competitive advantage. Companies that embrace these innovations will see improved efficiency, reduced costs, and enhanced customer relationships.</p>
    `
  },
  {
    slug: "export-trading-guide",
    title: "Complete Guide to Export Trading in 2025",
    excerpt: "Navigate the complexities of international trade with our comprehensive guide to export trading, compliance, and market expansion strategies.",
    author: "ALC Team",
    date: "2025-01-10",
    readTime: "8 min read",
    category: "Export Trading",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    content: `
      <h2>Mastering Export Trading</h2>
      <p>Export trading offers tremendous opportunities for business growth, but it also comes with unique challenges. Understanding the fundamentals is key to success.</p>
      
      <h3>1. Market Research and Entry Strategy</h3>
      <p>Before entering new markets, thorough research is essential. Understanding local regulations, customer preferences, and competitive landscape will inform your strategy.</p>
      
      <h3>2. Compliance and Documentation</h3>
      <p>Export compliance is complex but critical. Proper documentation, customs procedures, and regulatory adherence prevent costly delays and penalties.</p>
      
      <h3>3. Logistics and Supply Chain</h3>
      <p>Reliable logistics are the backbone of successful export trading. Partnering with experienced logistics providers ensures smooth operations and customer satisfaction.</p>
      
      <h2>Getting Started</h2>
      <p>Begin with a clear understanding of your target markets, develop a comprehensive compliance strategy, and build strong logistics partnerships. Success in export trading requires preparation and patience.</p>
    `
  },
  {
    slug: "supply-chain-optimization",
    title: "Supply Chain Optimization Strategies for 2025",
    excerpt: "Learn proven strategies to optimize your supply chain, reduce costs, and improve efficiency in today's dynamic business environment.",
    author: "ALC Team",
    date: "2025-01-05",
    readTime: "6 min read",
    category: "Supply Chain",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop",
    content: `
      <h2>Optimizing Your Supply Chain</h2>
      <p>Supply chain optimization is more critical than ever in today's competitive landscape. Companies that streamline their operations gain significant advantages in cost, speed, and reliability.</p>
      
      <h3>1. Data-Driven Decision Making</h3>
      <p>Leverage data analytics to identify inefficiencies and opportunities for improvement. Real-time insights enable proactive decision-making and continuous optimization.</p>
      
      <h3>2. Technology Integration</h3>
      <p>Modern supply chains require integrated technology solutions. From warehouse management systems to transportation optimization platforms, technology drives efficiency.</p>
      
      <h3>3. Supplier Relationship Management</h3>
      <p>Strong supplier relationships are essential for supply chain success. Collaborative partnerships lead to better pricing, improved quality, and enhanced reliability.</p>
      
      <h2>Implementation Steps</h2>
      <p>Start with a comprehensive assessment of your current supply chain, identify key improvement areas, and implement changes incrementally. Measure results and adjust strategies based on performance data.</p>
    `
  },
  {
    slug: "sustainable-logistics",
    title: "Sustainable Logistics: Green Solutions for Modern Business",
    excerpt: "Explore eco-friendly logistics practices that reduce environmental impact while maintaining efficiency and cost-effectiveness.",
    author: "ALC Team",
    date: "2025-01-03",
    readTime: "6 min read",
    category: "Sustainability",
    image: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&h=600&fit=crop",
    content: `
      <h2>Embracing Sustainable Logistics</h2>
      <p>Sustainability is no longer a choice but a necessity in modern logistics. Companies that adopt eco-friendly practices not only help the environment but also improve their bottom line.</p>
      
      <h3>1. Green Transportation Solutions</h3>
      <p>Electric vehicles, hybrid trucks, and alternative fuels are transforming transportation. These solutions reduce emissions while maintaining operational efficiency.</p>
      
      <h3>2. Optimized Route Planning</h3>
      <p>Advanced routing algorithms reduce fuel consumption and emissions by finding the most efficient paths. This benefits both the environment and your costs.</p>
      
      <h3>3. Sustainable Packaging</h3>
      <p>Eco-friendly packaging materials and reusable containers reduce waste and environmental impact. Customers increasingly prefer sustainable packaging options.</p>
      
      <h2>Benefits of Sustainable Practices</h2>
      <p>Beyond environmental benefits, sustainable logistics practices lead to cost savings, improved brand reputation, and compliance with evolving regulations. The future belongs to companies that prioritize sustainability.</p>
    `
  },
  {
    slug: "customs-compliance-guide",
    title: "Complete Guide to International Customs Compliance",
    excerpt: "Navigate complex customs regulations with confidence using our comprehensive guide to international trade compliance.",
    author: "ALC Team",
    date: "2025-01-01",
    readTime: "8 min read",
    category: "Compliance",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop",
    content: `
      <h2>Navigating Customs Compliance</h2>
      <p>Customs compliance is a critical aspect of international trade that can make or break your business operations. Understanding the requirements is essential for smooth cross-border transactions.</p>
      
      <h3>1. Documentation Requirements</h3>
      <p>Proper documentation is the foundation of customs compliance. Commercial invoices, packing lists, and certificates of origin must be accurate and complete.</p>
      
      <h3>2. Tariff Classification</h3>
      <p>Correctly classifying your goods according to the Harmonized System (HS) codes is crucial for determining applicable duties and taxes.</p>
      
      <h3>3. Regulatory Compliance</h3>
      <p>Stay updated with changing regulations in your target markets. Compliance requirements vary by country and product type.</p>
      
      <h2>Best Practices</h2>
      <p>Work with experienced customs brokers, maintain detailed records, and stay informed about regulatory changes. Proactive compliance management prevents costly delays and penalties.</p>
    `
  },
  {
    slug: "warehouse-automation",
    title: "The Future of Warehouse Automation",
    excerpt: "How AI and robotics are transforming warehouse operations and what it means for the logistics industry.",
    author: "ALC Team",
    date: "2024-12-28",
    readTime: "5 min read",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&h=600&fit=crop",
    content: `
      <h2>The Automation Revolution</h2>
      <p>Warehouse automation is rapidly transforming how goods are stored, picked, and shipped. AI-powered systems and robotics are creating unprecedented efficiency in logistics operations.</p>
      
      <h3>1. AI-Powered Inventory Management</h3>
      <p>Machine learning algorithms predict demand patterns, optimize stock levels, and reduce waste. This leads to better customer service and lower costs.</p>
      
      <h3>2. Robotic Picking and Packing</h3>
      <p>Automated systems handle repetitive tasks with speed and accuracy. This increases productivity while reducing human error and workplace injuries.</p>
      
      <h3>3. Smart Warehouse Systems</h3>
      <p>Integrated technology platforms coordinate all warehouse operations in real-time. This creates seamless workflows and improved visibility.</p>
      
      <h2>Implementation Considerations</h2>
      <p>While automation offers significant benefits, implementation requires careful planning. Consider your specific needs, budget constraints, and workforce impact when designing your automation strategy.</p>
    `
  }
]

export function BlogPost() {
  const params = useParams()
  const slug = params?.slug as string
  
  // Find the blog post by slug
  const post = blogPosts.find(p => p.slug === slug)
  
  // If no post found, show a default or error state
  if (!post) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-3xl font-bold text-brand-navy mb-4">Blog Post Not Found</h1>
        <p className="text-brand-navy/70 mb-6">The blog post you're looking for doesn't exist.</p>
        <Link href="/blog" className="text-brand-teal hover:underline">
          ← Back to Blog
        </Link>
      </div>
    )
  }

  return (
    <article>
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-brand-navy to-brand-deep text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/90 to-brand-navy/70" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <Link href="/blog" className="inline-flex items-center text-brand-aqua hover:text-white mb-8 group transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm font-medium">Back to Blog</span>
            </Link>

            <div className="mb-6">
              <span className="bg-brand-teal text-white px-4 py-2 rounded-full text-sm font-semibold">
                {post.category}
              </span>
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-8 leading-tight max-w-4xl">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-white/90 mb-8">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-full flex items-center justify-center">
                  <User size={16} className="text-brand-teal" />
                </div>
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-full flex items-center justify-center">
                  <Calendar size={16} className="text-brand-teal" />
                </div>
                <span className="font-medium">{new Date(post.date).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-brand-teal/20 rounded-full flex items-center justify-center">
                  <Clock size={16} className="text-brand-teal" />
                </div>
                <span className="font-medium">{post.readTime}</span>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-white/90 leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-8"
            >
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 lg:p-12">
                <div
                  className="prose prose-lg max-w-none 
                    prose-headings:font-heading prose-headings:text-brand-navy prose-headings:font-bold
                    prose-h2:text-3xl prose-h2:mb-6 prose-h2:mt-12 prose-h2:text-brand-navy
                    prose-h3:text-xl prose-h3:mb-4 prose-h3:mt-8 prose-h3:text-brand-navy/90
                    prose-p:text-brand-navy/80 prose-p:leading-relaxed prose-p:mb-6 prose-p:text-base
                    prose-a:text-brand-teal prose-a:no-underline hover:prose-a:underline 
                    prose-strong:text-brand-navy prose-strong:font-semibold
                    prose-ul:my-6 prose-li:mb-2 prose-li:text-brand-navy/80
                    prose-ol:my-6 prose-li:mb-2 prose-li:text-brand-navy/80
                    first:prose-h2:mt-0"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
                
                {/* Article Footer */}
                <div className="mt-12 pt-8 border-t border-gray-200">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center space-x-6 text-sm text-brand-navy/60">
                      <div className="flex items-center space-x-2">
                        <User size={16} />
                        <span>By {post.author}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar size={16} />
                        <span>{new Date(post.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <span className="text-sm text-brand-navy/60">Share:</span>
                      <button className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                        <Linkedin size={14} />
                      </button>
                      <button className="w-8 h-8 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                        <Twitter size={14} />
                      </button>
                      <button className="w-8 h-8 bg-blue-800 text-white rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors">
                        <Facebook size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-4"
            >
              <div className="sticky top-32 space-y-6">
                {/* Author Info */}
                <div className="bg-gradient-to-br from-brand-navy to-brand-deep text-white rounded-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-brand-teal rounded-full flex items-center justify-center">
                      <User size={20} />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg">{post.author}</h3>
                      <p className="text-white/80 text-sm">Logistics Expert</p>
                    </div>
                  </div>
                  <p className="text-white/90 text-sm leading-relaxed">
                    Our team of logistics professionals brings decades of experience in supply chain optimization, international trade, and technology-driven solutions.
                  </p>
                </div>

                {/* Table of Contents */}
                <div className="bg-brand-offwhite rounded-2xl p-6">
                  <h3 className="font-heading font-bold text-brand-navy mb-4 flex items-center">
                    <span className="mr-2">📋</span>
                    Article Contents
                  </h3>
                  <nav className="space-y-2">
                    <a href="#ai-optimization" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      • AI-Powered Route Optimization
                    </a>
                    <a href="#sustainable-shipping" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      • Sustainable Shipping Solutions
                    </a>
                    <a href="#real-time-visibility" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      • Real-Time Visibility
                    </a>
                    <a href="#business-impact" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      • What This Means for Your Business
                    </a>
                  </nav>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-br from-brand-teal to-brand-aqua text-white rounded-2xl p-6">
                  <h3 className="font-heading font-bold mb-3 text-lg">Need Logistics Support?</h3>
                  <p className="text-white/90 text-sm mb-6 leading-relaxed">
                    Get expert advice and customized solutions for your supply chain challenges.
                  </p>
                  <Button variant="secondary" size="sm" asChild className="w-full bg-white text-brand-navy hover:bg-gray-100">
                    <Link href="/contact">Contact Our Experts</Link>
                  </Button>
                </div>

                {/* Related Services */}
                <div className="bg-white border border-gray-200 rounded-2xl p-6">
                  <h3 className="font-heading font-bold text-brand-navy mb-4">Related Services</h3>
                  <div className="space-y-3">
                    <Link href="/services#ocean-freight" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      → Ocean Freight Solutions
                    </Link>
                    <Link href="/services#air-freight" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      → Air Freight Services
                    </Link>
                    <Link href="/services#customs" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      → Customs & Compliance
                    </Link>
                    <Link href="/services#warehousing" className="block text-brand-navy/70 hover:text-brand-teal text-sm transition-colors">
                      → Warehousing & Distribution
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </article>
  )
}
