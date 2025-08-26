"use client"

import { motion } from "framer-motion"
import { Award, Users, Globe, TrendingUp } from "lucide-react"

const stats = [
  { icon: Award, number: "25+", label: "Years Experience" },
  { icon: Users, number: "500+", label: "Happy Clients" },
  { icon: Globe, number: "150+", label: "Countries Served" },
  { icon: TrendingUp, number: "99.8%", label: "Success Rate" },
]

export function AboutHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-navy to-brand-deep text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-aqua/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-brand-aqua">ALC</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            For over 25 years, All Logistics Cargo has been the trusted partner for businesses seeking reliable,
            efficient, and cost-effective logistics solutions worldwide.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <div className="font-heading text-3xl font-bold text-white mb-2">{stat.number}</div>
                <p className="text-white/80 text-sm">{stat.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
