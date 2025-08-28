"use client"

import { motion } from "motion/react"
import { Plane, Ship, Warehouse, FileCheck } from "lucide-react"

export function ServicesHero() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-brand-navy to-brand-deep text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-brand-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 bg-brand-aqua/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 px-2">
            Comprehensive <span className="text-brand-aqua">Logistics Solutions</span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed px-4 sm:px-6">
            From air freight to customs clearance, we provide end-to-end logistics services designed to optimize your
            supply chain and drive your business forward.
          </p>
        </motion.div>

        {/* Service icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto px-4 sm:px-6"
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
                <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-lg sm:rounded-xl md:rounded-2xl flex items-center justify-center mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-10 md:w-10 text-white" />
                </div>
                <p className="text-white/80 font-medium text-xs sm:text-sm md:text-base px-1">{service.label}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
