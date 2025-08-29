"use client"

import { motion } from "motion/react"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export function ContactHero() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-brand-navy to-brand-deep text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-5 sm:left-10 w-24 h-24 sm:w-32 sm:h-32 bg-brand-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-32 h-32 sm:w-40 sm:h-40 bg-brand-aqua/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            Ready to <span className="text-brand-aqua">Expand Globally</span>?
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed px-2">
            Let's discuss how ALC can help you enter new markets, optimize your supply chain, and accelerate your global growth. Our export trading and logistics experts are ready to partner with you.
          </p>
        </motion.div>

        {/* Quick contact info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-5xl mx-auto px-2"
        >
          {[
            { icon: Phone, label: "Call Us", value: "(310) 609-0144" },
            { icon: Mail, label: "Email Us", value: "info@alllogisticscargo.com" },
            { icon: MapPin, label: "Visit Us", value: "2320 North Alameda Street, Compton, CA 90222" },
            { icon: Clock, label: "Business Hours", value: "Mon-Fri 8AM-5PM PST" },
          ].map((contact, index) => {
            const Icon = contact.icon
            return (
              <motion.div
                key={contact.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="text-center group"
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                </div>
                <p className="text-white/60 text-xs sm:text-sm mb-1">{contact.label}</p>
                <p className="text-white font-medium text-xs sm:text-sm md:text-base">{contact.value}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
