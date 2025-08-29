"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Ship, Package, Clock, DollarSign, Shield, Globe, TrendingUp, CheckCircle } from "lucide-react"

const oceanFreightFeatures = [
  {
    icon: Ship,
    title: "FCL (Full Container Load)",
    description: "Dedicated containers for large shipments with guaranteed allocation and competitive pricing.",
    benefits: ["45-day price locks", "Guaranteed space", "Direct port-to-port", "Flexible scheduling"]
  },
  {
    icon: Package,
    title: "LCL (Less than Container Load)",
    description: "Consolidated shipping for smaller shipments, sharing container space with other cargo.",
    benefits: ["14-day price locks", "Cost-effective", "Weekly departures", "Door-to-door service"]
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Access to major ports worldwide with reliable partners and competitive rates.",
    benefits: ["Major trade lanes", "Local expertise", "Port relationships", "Market knowledge"]
  }
]

const advantages = [
  {
    icon: Clock,
    title: "Guaranteed Allocation",
    description: "Secure space on vessels with advance booking and priority loading."
  },
  {
    icon: DollarSign,
    title: "Price Locks",
    description: "FCL: 45 days, LCL: 14 days - protecting you from rate fluctuations."
  },
  {
    icon: Shield,
    title: "Cargo Insurance",
    description: "Comprehensive coverage for your shipments with competitive rates."
  },
  {
    icon: TrendingUp,
    title: "Performance Tracking",
    description: "Real-time visibility and performance analytics for all shipments."
  }
]

export function OceanFreightSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-6">
            Ocean Freight Solutions
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            Reliable ocean freight services with guaranteed allocation, competitive pricing, and global reach. 
            From FCL to LCL, we ensure your cargo reaches its destination safely and on time.
          </p>
        </motion.div>

        {/* Service Types */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {oceanFreightFeatures.map((feature, index) => (
            <Card key={index} className="border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-6">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-navy mb-4">{feature.title}</h3>
                <p className="text-brand-navy/70 mb-6 leading-relaxed">{feature.description}</p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <li key={benefitIndex} className="flex items-center text-sm text-brand-navy/80">
                      <CheckCircle className="w-4 h-4 text-brand-teal mr-2 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Key Advantages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-12">
            Why Choose Our Ocean Freight Services?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <advantage.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-heading font-bold text-brand-navy mb-2">{advantage.title}</h4>
                <p className="text-brand-navy/70 text-sm leading-relaxed">{advantage.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-brand-navy to-brand-deep text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Ready to Ship Your Cargo?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get instant quotes, guaranteed allocation, and competitive rates for your ocean freight needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-brand-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-teal/90 transition-colors">
                Get Ocean Freight Quote
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Speak with Expert
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
