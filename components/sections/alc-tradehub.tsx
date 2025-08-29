"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Monitor, 
  Search, 
  FileText, 
  Calculator, 
  Leaf, 
  Zap, 
  Shield, 
  TrendingUp,
  ArrowRight,
  CheckCircle
} from "lucide-react"
import Link from "next/link"

const tradehubFeatures = [
  {
    icon: Search,
    title: "Instant Quotes & Bookings",
    description: "Get real-time pricing and book shipments instantly through our advanced platform.",
    color: "from-brand-teal to-brand-aqua"
  },
  {
    icon: Monitor,
    title: "Real-Time Tracking & Notifications",
    description: "Monitor your shipments with live updates and automated notifications at every stage.",
    color: "from-brand-teal to-brand-aqua"
  },
  {
    icon: FileText,
    title: "On-Demand Invoices & Secure Payments",
    description: "Generate invoices instantly and make secure payments through integrated payment systems.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Calculator,
    title: "Compliance Tools & Duty Calculator",
    description: "Automated compliance tools and accurate duty calculations for all your shipments.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Leaf,
    title: "Carbon Footprint Reporting",
    description: "Track and report your environmental impact with measurable CO₂ savings data.",
    color: "from-yellow-500 to-orange-500"
  },
  {
    icon: Shield,
    title: "Advanced Security & Compliance",
    description: "Bank-level security with blockchain verification for all transactions and documentation.",
    color: "from-indigo-500 to-purple-500"
  }
]

const results = [
  "Complete visibility across all shipments",
  "Significant cost savings through optimization",
  "Scalable solutions for business growth",
  "24/7 access to logistics operations",
  "Automated compliance and documentation",
  "Real-time decision making capabilities"
]

export function ALCTradeHub() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Simple background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4"
          >
            <Zap className="h-4 w-4" />
            Technology Platform
          </motion.div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">ALC TradeHub</span>
            <br />
            <span className="text-slate-700">Your Digital Logistics Command Center</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-4xl mx-auto px-2 leading-relaxed">
            Experience the future of logistics with our comprehensive digital platform that provides instant quotes, 
            real-time tracking, compliance automation, and carbon reporting—all in one integrated solution.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tradehubFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200 h-full">
                    <CardContent className="p-6 text-center h-full flex flex-col">
                      <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      
                      <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm flex-grow">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                Result: Complete Visibility, Cost Savings, and Scalability
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.map((result, index) => (
                  <motion.div
                    key={result}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 1.0 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="h-5 w-5 text-teal-400 flex-shrink-0" />
                    <span className="text-white/90">{result}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-200">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
              Ready to Experience the Future of Logistics?
            </h3>
            <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
              Join the businesses already leveraging ALC TradeHub to streamline operations, 
              reduce costs, and scale their global logistics capabilities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/portal"
                className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <span>Access TradeHub</span>
                <ArrowRight className="h-4 w-5 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 px-6 py-3 border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                <span>Schedule Demo</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
