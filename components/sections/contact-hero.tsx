"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export function ContactHero() {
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
            Get in <span className="text-brand-aqua">Touch</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto leading-relaxed">
            Ready to optimize your logistics operations? Our experts are here to help you find the perfect solution for
            your business needs.
          </p>
        </motion.div>

        {/* Quick contact info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
        >
          {[
            { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
            { icon: Mail, label: "Email Us", value: "info@alllogisticscargo.com" },
            { icon: MapPin, label: "Visit Us", value: "Compton, CA 90220" },
            { icon: Clock, label: "Business Hours", value: "24/7 Support" },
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
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <p className="text-white/60 text-sm mb-1">{contact.label}</p>
                <p className="text-white font-medium">{contact.value}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
