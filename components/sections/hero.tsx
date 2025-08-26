"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Package, Truck } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/cargo-ship-at-port-with-containers-and-cranes-indu.png')`,
          }}
        />
        <div className="absolute inset-0 gradient-brand opacity-75" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/95 via-brand-navy/80 to-transparent" />
        {/* Enhanced teal glow effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-brand-teal/20" />
        {/* Additional overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-brand-navy/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
          >
            Streamlining Logistics for <span className="text-brand-aqua drop-shadow-2xl">Seamless Operations</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/95 mb-8 leading-relaxed max-w-3xl mx-auto font-medium"
          >
            Professional logistics and cargo services with over 25 years of experience. From air freight to customs
            clearance, we deliver excellence across the globe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button variant="teal" size="xl" asChild className="group shadow-2xl hover:shadow-brand-teal/50">
              <Link href="/contact" className="flex items-center justify-center px-8 py-6 text-lg font-semibold">
                <Package className="mr-3 h-6 w-6" />
                Get a Quote
                <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="bg-white/15 border-2 border-white/40 text-white hover:bg-white hover:text-brand-navy hover:border-white shadow-xl hover:shadow-white/30"
            >
              <Link href="/track" className="flex items-center justify-center px-8 py-6 text-lg font-semibold">
                <Truck className="mr-3 h-6 w-6" />
                Track Shipment
              </Link>
            </Button>
          </motion.div>
        </motion.div>

        {/* Enhanced floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="absolute top-1/4 left-10 hidden lg:block"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-brand-teal/30 to-brand-aqua/20 rounded-full blur-2xl" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-10 hidden lg:block"
        >
          <div className="w-32 h-32 bg-gradient-to-br from-brand-aqua/25 to-brand-teal/15 rounded-full blur-2xl" />
        </motion.div>
        {/* Additional floating elements for more visual interest */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 180, 360] }}
          transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 2 }}
          className="absolute top-1/3 right-1/4 hidden lg:block"
        >
          <div className="w-16 h-16 bg-brand-teal/15 rounded-full blur-xl" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 25, 0], rotate: [360, 180, 0] }}
          transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 3 }}
          className="absolute bottom-1/3 left-1/4 hidden lg:block"
        >
          <div className="w-20 h-20 bg-brand-aqua/20 rounded-full blur-xl" />
        </motion.div>
        
        {/* Subtle particle effects */}
        <motion.div
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
          className="absolute top-1/2 left-20 hidden lg:block"
        >
          <div className="w-2 h-2 bg-brand-aqua/40 rounded-full" />
        </motion.div>
        <motion.div
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
          className="absolute top-1/3 right-32 hidden lg:block"
        >
          <div className="w-1.5 h-1.5 bg-brand-teal/50 rounded-full" />
        </motion.div>
        <motion.div
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, delay: 2 }}
          className="absolute bottom-1/3 left-32 hidden lg:block"
        >
          <div className="w-1 h-1 bg-white/60 rounded-full" />
        </motion.div>
      </div>

      {/* Enhanced scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center bg-white/10 backdrop-blur-sm"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
            className="w-1.5 h-3 bg-white/80 rounded-full mt-2"
          />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-white/70 text-xs mt-2 font-medium"
        >
          Scroll to explore
        </motion.p>
      </motion.div>
    </section>
  )
}
