"use client"

import { motion } from "framer-motion"
import { BookOpen, TrendingUp, Globe } from "lucide-react"

export function BlogHero() {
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
            Logistics <span className="text-brand-aqua">Insights</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Stay informed with the latest trends, insights, and best practices in global logistics and supply chain
            management.
          </p>
        </motion.div>

        {/* Category icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {[
            { icon: BookOpen, label: "Industry News" },
            { icon: TrendingUp, label: "Market Trends" },
            { icon: Globe, label: "Global Trade" },
          ].map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <p className="text-white/80 font-medium">{category.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
