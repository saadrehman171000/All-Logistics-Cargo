"use client"

import { motion } from "framer-motion"
import { Award, Globe, Clock } from "lucide-react"

const stats = [
  {
    icon: Award,
    number: "25+",
    label: "Years of Experience",
    description: "Trusted logistics partner since 1999",
  },
  {
    icon: Globe,
    number: "150+",
    label: "Global Network",
    description: "Countries served worldwide",
  },
  {
    icon: Clock,
    number: "99.8%",
    label: "On-Time Delivery",
    description: "Reliable and punctual service",
  },
]

export function Trust() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-offwhite to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">Trust & Credibility</h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Our track record speaks for itself. Here's why industry leaders trust ALC with their logistics needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="mb-6">
                  <div className="w-20 h-20 mx-auto bg-gradient-to-br from-brand-navy to-brand-deep rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 glow-teal">
                    <Icon className="h-10 w-10 text-brand-teal" />
                  </div>
                </div>
                <motion.div
                  initial={{ scale: 0.5 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                  viewport={{ once: true }}
                  className="mb-4"
                >
                  <div className="font-heading text-4xl md:text-5xl font-bold text-brand-navy mb-2">{stat.number}</div>
                  <div className="font-heading text-xl font-semibold text-brand-teal mb-2">{stat.label}</div>
                </motion.div>
                <p className="text-brand-navy/70 leading-relaxed">{stat.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
