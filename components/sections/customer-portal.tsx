"use client"

import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Monitor, Shield, Clock, FileText, Truck, Bell, CreditCard, TrendingUp, Zap } from "lucide-react"
import Link from "next/link"

const portalFeatures = [
  {
    icon: Monitor,
    title: "Live Shipment Tracking",
    description: "See every milestone in real time with comprehensive tracking updates",
    highlight: "Real-time Updates"
  },
  {
    icon: FileText,
    title: "Complete Shipment History",
    description: "Secure, searchable records of all your logistics operations",
    highlight: "Full Records"
  },
  {
    icon: CreditCard,
    title: "Invoices On-Demand",
    description: "View, download, and pay instantly through the portal",
    highlight: "Instant Access"
  },
  {
    icon: Truck,
    title: "Book New Shipments",
    description: "Place orders directly online with our streamlined booking system",
    highlight: "Easy Booking"
  },
  {
    icon: TrendingUp,
    title: "Quote Request Tool",
    description: "Get pricing fast for new shipments with instant quote generation",
    highlight: "Fast Quotes"
  },
  {
    icon: Bell,
    title: "Automatic Notifications",
    description: "Email/SMS updates at every stage of your shipment",
    highlight: "Always Informed"
  }
]

const portalBenefits = [
  {
    icon: Clock,
    title: "Saves Time",
    description: "All shipping, quoting, and billing in one place"
  },
  {
    icon: Shield,
    title: "Creates Confidence",
    description: "Automatic updates mean no surprises"
  },
  {
    icon: TrendingUp,
    title: "Drives Growth",
    description: "Easier shipping = faster entry into new markets"
  },
  {
    icon: Zap,
    title: "Puts You in Control",
    description: "One dashboard for everything"
  }
]

export function CustomerPortal() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/3 to-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4"
          >
            <Monitor className="h-4 w-4" />
            Customer Portal
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4"
          >
            Track. Quote. Pay. <span className="text-teal-600">Grow.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed"
          >
            Your logistics and market expansion hub — all in one place. Experience the power of having 
            complete control over your global operations through our intuitive customer portal.
          </motion.p>
        </motion.div>

        {/* Portal Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portalFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200 relative overflow-hidden">
                    {/* Hover effect background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Icon */}
                    <div className="relative z-10 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">
                        {feature.title}
                      </h3>
                      <p className="text-slate-600 mb-3 leading-relaxed text-sm">
                        {feature.description}
                      </p>
                      
                      {/* Highlight */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-600 rounded-full text-xs font-medium">
                        {feature.highlight}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Portal Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-3">
              Why Choose Our Portal?
            </h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover how our customer portal transforms your logistics experience
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portalBenefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-teal-400 transition-colors duration-300">
                      {benefit.title}
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
            
            {/* Content */}
            <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-12 text-white">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Take Control?
              </h3>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Join thousands of businesses already using our customer portal to streamline their logistics 
                operations and accelerate global growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button 
                  variant="teal" 
                  size="lg" 
                  asChild 
                  className="group bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0"
                >
                  <Link href="/portal" className="flex items-center gap-3 whitespace-nowrap">
                    <span>Login to Portal</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  asChild 
                  className="border-2 border-white/40 text-white hover:bg-white hover:text-slate-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/contact">Request Access</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
