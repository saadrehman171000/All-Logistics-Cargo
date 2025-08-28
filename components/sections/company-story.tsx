"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Heart, Zap } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Help Businesses Enter New Markets",
    description:
      "We provide comprehensive market expansion support, helping businesses confidently enter new regions with our expertise and local partnerships.",
  },
  {
    icon: Eye,
    title: "Provide End-to-End Logistics Solutions",
    description:
      "From feeder vessels to predictive intelligence, we offer complete logistics services that handle every aspect of your supply chain.",
  },
  {
    icon: Heart,
    title: "Create Growth Opportunities Beyond Shipping",
    description:
      "We don't just move cargo—we unlock global opportunities through export trading, market access, and business growth support.",
  },
  {
    icon: Zap,
    title: "Digital-First Innovation",
    description:
      "As a digital-first NVOCC, we combine cutting-edge technology with logistics expertise to deliver smarter, more efficient solutions.",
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
                  Founded in 1996, All Logistics Cargo (ALC) has nearly three decades of trust in global trade.
                </p>
                <p>
                  We began as a traditional freight forwarder. Today, we are a digital-first NVOCC and Export Trading Company, combining technology, logistics, and market entry support.
                </p>
                <p>
                  Our mission is simple: help businesses enter new markets, provide end-to-end logistics solutions, and create growth opportunities beyond shipping.
                </p>
                <p>
                  We don't just move goods. We unlock global opportunities.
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">Our Mission</h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Our mission is simple and focused on helping businesses grow globally through comprehensive logistics and market expansion support.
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
