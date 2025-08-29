"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Warehouse, Truck, Package, Clock, Shield, Globe, CheckCircle, Zap, MapPin } from "lucide-react"

const warehousingServices = [
  {
    icon: Warehouse,
    title: "Secure Storage",
    description: "Climate-controlled and secure warehousing facilities with 24/7 monitoring.",
    features: ["Climate control", "24/7 security", "Fire suppression", "Inventory management"]
  },
  {
    icon: Package,
    title: "Order Fulfillment",
    description: "Complete order processing from picking to packaging and shipping.",
    features: ["Pick & pack", "Quality control", "Custom packaging", "Shipping labels"]
  },
  {
    icon: Truck,
    title: "Last-Mile Delivery",
    description: "Efficient local delivery services to reach your customers quickly.",
    features: ["Same-day delivery", "Route optimization", "Real-time tracking", "Proof of delivery"]
  }
]

const distributionFeatures = [
  {
    icon: Clock,
    title: "Fast Processing",
    description: "Quick order processing and same-day shipping for urgent orders."
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    description: "Multiple quality checkpoints to ensure product integrity."
  },
  {
    icon: Globe,
    title: "Global Network",
    description: "Strategic warehouse locations for efficient global distribution."
  },
  {
    icon: Zap,
    title: "Technology Integration",
    description: "Advanced WMS and real-time inventory tracking systems."
  }
]

const facilityTypes = [
  "General Warehousing",
  "Cold Storage",
  "Hazmat Storage",
  "E-commerce Fulfillment",
  "Cross-Dock Operations",
  "Value-Added Services"
]

export function WarehousingSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />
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
            Warehousing & Distribution
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            Strategic warehousing solutions and efficient distribution services to optimize your supply chain. 
            From secure storage to last-mile delivery, we handle your logistics needs end-to-end.
          </p>
        </motion.div>

        {/* Core Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {warehousingServices.map((service, index) => (
            <Card key={index} className="border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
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

        {/* Key Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-12">
            Why Choose Our Warehousing?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {distributionFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-heading font-bold text-brand-navy mb-2">{feature.title}</h4>
                <p className="text-brand-navy/70 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Facility Types */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-8">
            Facility Types Available
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {facilityTypes.map((facility, index) => (
              <div key={index} className="bg-brand-offwhite rounded-xl p-4 text-center">
                <span className="text-brand-navy font-medium text-sm">{facility}</span>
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
          <div className="bg-gradient-to-br from-orange-500 to-purple-600 text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Ready to Optimize Your Storage?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get efficient warehousing solutions, order fulfillment, and distribution services for your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Warehousing Quote
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Tour Our Facilities
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
