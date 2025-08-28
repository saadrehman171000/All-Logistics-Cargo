"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Factory, Building2, Truck, ShoppingCart, Presentation } from "lucide-react"

const industries = [
  {
    icon: Factory,
    title: "Exporters & Manufacturers",
    description: "Expand into new regions with confidence through our comprehensive market expansion support.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Building2,
    title: "Small & Mid-Sized Businesses",
    description: "Global reach without complexity - we handle the logistics so you can focus on growth.",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    icon: Truck,
    title: "Freight Forwarders",
    description: "White-label support to scale your service offering and expand your capabilities.",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Sellers",
    description: "Reliable shipping and payments for global sales with our end-to-end solutions.",
    gradient: "from-orange-500 to-red-500"
  },
  {
    icon: Presentation,
    title: "Trade Show Exhibitors",
    description: "Timely, secure delivery when visibility matters most for your global exhibitions.",
    gradient: "from-yellow-500 to-orange-500"
  }
]

export function IndustriesServed() {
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
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4">
            <Factory className="h-4 w-4" />
            Industries We Serve
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Serving <span className="text-teal-600">Diverse Industries</span> with Tailored Solutions
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            From exporters to e-commerce sellers, we provide specialized logistics solutions that meet the unique needs of each industry.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon
            return (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200">
                  <CardContent className="p-6">
                    {/* Icon */}
                    <div className={`w-14 h-14 bg-gradient-to-br ${industry.gradient} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-lg font-bold text-slate-900 mb-3">
                      {industry.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm">
                      {industry.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
