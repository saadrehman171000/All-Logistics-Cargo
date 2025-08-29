"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Plane, Clock, Zap, Shield, Globe, TrendingUp, CheckCircle, Package } from "lucide-react"

const airFreightServices = [
  {
    icon: Plane,
    title: "Express Air Freight",
    description: "Urgent shipments with guaranteed delivery times and priority handling.",
    features: ["Same-day pickup", "Priority loading", "Real-time tracking", "Guaranteed delivery"]
  },
  {
    icon: Package,
    title: "Standard Air Freight",
    description: "Reliable air transportation with competitive rates and flexible scheduling.",
    features: ["Flexible scheduling", "Cost-effective", "Reliable service", "Global coverage"]
  },
  {
    icon: Zap,
    title: "Charter Services",
    description: "Dedicated aircraft for large shipments or special requirements.",
    features: ["Dedicated aircraft", "Custom routing", "Special handling", "Exclusive service"]
  }
]

const benefits = [
  {
    icon: Clock,
    title: "Speed & Reliability",
    description: "Fastest delivery option with guaranteed transit times and real-time tracking."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Access to major airports worldwide with extensive carrier network."
  },
  {
    icon: Shield,
    title: "Secure Handling",
    description: "Professional handling and comprehensive insurance coverage."
  },
  {
    icon: TrendingUp,
    title: "Flexible Solutions",
    description: "Customized solutions for various cargo types and requirements."
  }
]

const industries = [
  "Electronics & Technology",
  "Pharmaceuticals & Healthcare",
  "Fashion & Apparel",
  "Automotive Parts",
  "Perishable Goods",
  "High-Value Items"
]

export function AirFreightSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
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
            Air Freight Services
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            Fast, reliable air freight solutions for urgent shipments and time-sensitive cargo. 
            From express delivery to charter services, we provide comprehensive air transportation solutions.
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
          {airFreightServices.map((service, index) => (
            <Card key={index} className="border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-navy mb-4">{service.title}</h3>
                <p className="text-brand-navy/70 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-brand-navy/80">
                      <CheckCircle className="w-4 h-4 text-brand-teal mr-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Key Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-12">
            Why Choose Air Freight?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                                  <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-heading font-bold text-brand-navy mb-2">{benefit.title}</h4>
                <p className="text-brand-navy/70 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Industries Served */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-8">
            Industries We Serve
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <div key={index} className="bg-brand-offwhite rounded-xl p-4 text-center">
                <span className="text-brand-navy font-medium text-sm">{industry}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-brand-teal to-brand-aqua text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Need Fast Air Freight?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get instant quotes, guaranteed delivery times, and professional handling for your air freight needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-brand-navy px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Air Freight Quote
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Schedule Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
