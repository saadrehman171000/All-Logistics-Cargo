"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart, Zap } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To streamline global logistics operations by providing innovative, reliable, and cost-effective solutions that enable our clients to focus on their core business while we handle their supply chain complexities.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To be the world's most trusted logistics partner, setting industry standards for excellence, sustainability, and customer satisfaction in global freight and supply chain management.",
  },
  {
    icon: Heart,
    title: "Our Values",
    description:
      "Integrity, reliability, innovation, and customer-centricity guide everything we do. We believe in building long-term partnerships based on trust, transparency, and mutual success.",
  },
  {
    icon: Zap,
    title: "Our Commitment",
    description:
      "We are committed to continuous improvement, embracing new technologies, and maintaining the highest standards of service quality while contributing to sustainable global trade practices.",
  },
]

export function CompanyStory() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Story */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-6">Our Story</h2>
              <div className="space-y-4 text-brand-navy/80 leading-relaxed">
                <p>
                  Founded in 1999 in Compton, California, All Logistics Cargo began as a small freight forwarding
                  company with a simple mission: to make international shipping accessible and reliable for businesses
                  of all sizes.
                </p>
                <p>
                  Over the past 25 years, we've grown from a local operation to a global logistics powerhouse, serving
                  clients across 150+ countries. Our success is built on the foundation of trust, innovation, and an
                  unwavering commitment to customer satisfaction.
                </p>
                <p>
                  Today, ALC stands as a testament to what's possible when you combine industry expertise with
                  cutting-edge technology and a genuine passion for helping businesses succeed in the global
                  marketplace.
                </p>
              </div>
            </div>
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden shadow-xl"
              >
                <img
                  src="/company-headquarters-building.png"
                  alt="ALC Company Headquarters"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 to-transparent" />
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Mission, Vision, Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">What Drives Us Forward</h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Our core principles and values that shape every decision and guide our commitment to excellence.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  hover
                  className="h-full border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300"
                >
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-xl flex items-center justify-center">
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-heading text-xl font-bold text-brand-navy">{value.title}</h3>
                    </div>
                    <p className="text-brand-navy/70 leading-relaxed">{value.description}</p>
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
