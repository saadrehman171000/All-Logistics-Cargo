"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Diagonal gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-deep to-brand-navy" />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-teal/10 to-transparent" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-brand-teal to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-brand-aqua to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Streamline Your <span className="text-brand-aqua">Logistics Operations?</span>
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Get a personalized quote today and discover how ALC can optimize your supply chain for maximum efficiency
            and cost savings.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button variant="teal" size="xl" asChild className="group shadow-2xl hover:shadow-brand-teal/50">
              <Link href="/contact" className="flex items-center justify-center px-8 py-6 text-lg font-semibold">
                Get Your Free Quote
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="bg-white/15 border-2 border-white/40 text-white hover:bg-white hover:text-brand-navy hover:border-white shadow-xl hover:shadow-white/30"
            >
              <Link href="tel:+15551234567" className="flex items-center justify-center px-8 py-6 text-lg font-semibold">
                <Phone className="mr-3 h-6 w-6" />
                Call Us Now
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-8 text-white/70"
          >
            <p className="text-sm">Available 24/7 • Free consultation • No obligation</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="absolute top-20 left-10 hidden lg:block"
      >
        <div className="w-24 h-24 bg-brand-teal/20 rounded-full blur-2xl" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-20 right-10 hidden lg:block"
      >
        <div className="w-32 h-32 bg-brand-aqua/20 rounded-full blur-2xl" />
      </motion.div>
    </section>
  )
}
