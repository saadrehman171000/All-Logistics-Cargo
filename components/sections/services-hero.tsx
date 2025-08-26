"use client"

import { motion } from "framer-motion"
import { Plane, Ship, Warehouse, FileCheck } from "lucide-react"

export function ServicesHero() {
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
            Comprehensive <span className="text-brand-aqua">Logistics Solutions</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            From air freight to customs clearance, we provide end-to-end logistics services designed to optimize your
            supply chain and drive your business forward.
          </p>
        </motion.div>

        {/* Service icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          {[
            { icon: Plane, label: "Air Freight" },
            { icon: Ship, label: "Ocean Freight" },
            { icon: Warehouse, label: "Warehousing" },
            { icon: FileCheck, label: "Customs" },
          ].map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-10 w-10 text-white" />
                </div>
                <p className="text-white/80 font-medium">{service.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
