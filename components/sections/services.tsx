"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Plane, Ship, Warehouse, FileCheck, ArrowRight, Zap, Globe, Shield, TrendingUp, Train, Truck, Package, Leaf } from "lucide-react"

const services = [
  {
    icon: Ship,
    title: "Ocean Freight (FCL & LCL)",
    description: "Guaranteed allocation, price locks (45 days FCL, 14 days LCL), consolidation services.",
    href: "/services#ocean-freight",
    gradient: "from-brand-teal to-brand-aqua",
    features: ["FCL & LCL", "Guaranteed Allocation", "Price Locks", "Consolidation"]
  },
  {
    icon: Plane,
    title: "Air Freight",
    description: "Fast, reliable, urgent shipping solutions with global air network coverage.",
    href: "/services#air-freight",
    gradient: "from-brand-teal to-brand-aqua",
    features: ["Express Shipping", "Global Network", "Urgent Solutions", "Reliable Service"]
  },
  {
    icon: Train,
    title: "Intermodal & Trucking",
    description: "Flexible LTL, TL, bulk, and flatbed transport solutions across all modes.",
    href: "/services#intermodal",
    gradient: "from-purple-500 to-pink-500",
    features: ["LTL & TL", "Bulk Transport", "Flatbed", "Intermodal"]
  },
  {
    icon: Warehouse,
    title: "Warehousing & Distribution",
    description: "Secure storage and last-mile delivery through our global network.",
    href: "/services#warehousing",
    gradient: "from-orange-500 to-red-500",
    features: ["Secure Storage", "Last-Mile Delivery", "Global Network", "Inventory Management"]
  },
  {
    icon: FileCheck,
    title: "Customs & Compliance",
    description: "Automated documentation and expert clearance with compliance automation.",
    href: "/services#customs",
    gradient: "from-yellow-500 to-orange-500",
    features: ["Automated Docs", "Expert Clearance", "Compliance Tools", "Duty Calculator"]
  },
  {
    icon: Globe,
    title: "Export Trading & Market Entry",
    description: "Connect with buyers, finance solutions, and simplify global expansion.",
    href: "/services#export-trading",
    gradient: "from-indigo-500 to-purple-500",
    features: ["Buyer Connections", "Finance Solutions", "Market Entry", "Global Expansion"]
  },
  {
    icon: TrendingUp,
    title: "Predictive Intelligence",
    description: "Data insights for smarter trade decisions and optimized routing.",
    href: "/services#intelligence",
    gradient: "from-teal-500 to-cyan-500",
    features: ["Data Insights", "Smart Decisions", "Optimized Routing", "Predictive Analytics"]
  }
]

export function Services() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-white via-slate-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-24 h-24 sm:w-32 sm:h-32 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-32 h-32 sm:w-40 sm:h-40 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-96 sm:h-96 bg-gradient-to-r from-teal-500/3 to-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4"
          >
            <Shield className="h-4 w-4" />
            Our Solutions
          </motion.div>

          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-3 sm:mb-4">
            Complete <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Logistics</span> + 
            <br className="hidden sm:block" />
            <span className="text-slate-700">Market Expansion Services</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 max-w-4xl mx-auto px-2">
            From ocean freight to predictive intelligence, we provide comprehensive logistics and market expansion services that don't just move cargo—they move your business forward.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <Card
                  hover
                  className="h-full group cursor-pointer border-2 border-transparent hover:border-teal-300 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 relative overflow-hidden"
                >
                  {/* Hover effect background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <CardContent className="p-4 sm:p-6 text-center h-full flex flex-col relative z-10">
                    <div className="mb-3 sm:mb-4">
                      <div className={`w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br ${service.gradient} rounded-xl sm:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-lg group-hover:shadow-2xl`}>
                        <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                      </div>
                    </div>
                    
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-900 mb-2 sm:mb-3 group-hover:text-teal-600 transition-colors duration-300">
                      {service.title}
                    </h3>
                    
                    <p className="text-slate-600 mb-3 sm:mb-4 flex-grow leading-relaxed text-xs sm:text-sm">
                      {service.description}
                    </p>

                    {/* Features list */}
                    <div className="mb-3 sm:mb-4">
                      <ul className="space-y-1 text-left">
                        {service.features.map((feature, featureIndex) => (
                          <motion.li
                            key={feature}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.8 + featureIndex * 0.1 }}
                            viewport={{ once: true }}
                            className="flex items-center gap-2 text-xs text-slate-600"
                          >
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-teal-500 rounded-full flex-shrink-0" />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={service.href}
                      className="inline-flex items-center text-teal-600 hover:text-teal-700 font-semibold group-hover:translate-x-2 transition-all duration-300 mt-auto text-xs sm:text-sm"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-3 w-3 sm:h-4 sm:w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Enhanced CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
            
            {/* Content */}
            <div className="relative bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 sm:mb-3">
                Need a Custom Solution?
              </h3>
              <p className="text-base sm:text-lg text-white/90 mb-4 sm:mb-6 max-w-2xl mx-auto">
                Every business is unique. Let us create a logistics solution tailored to your specific needs and growth objectives.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white font-semibold rounded-lg sm:rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto justify-center"
                >
                  <span>Get Custom Quote</span>
                  <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 border-2 border-white/40 text-white hover:bg-white hover:text-slate-900 font-semibold rounded-lg sm:rounded-xl transition-all duration-300 hover:scale-105 text-sm sm:text-base w-full sm:w-auto justify-center"
                >
                  <span>Talk to Expert</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
