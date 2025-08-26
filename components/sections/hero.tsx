"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Package, Truck, ChevronDown } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/cargo-ship-at-port-with-containers-and-cranes-indu.png')`,
          }}
        />
        
        {/* Clean dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/90 via-[#0A2540]/70 to-[#0A2540]/50" />
        
        {/* Subtle top-to-bottom gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/30 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-5xl mx-auto"
        >
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 leading-tight"
          >
            Streamlining Logistics for{" "}
            <span className="text-brand-teal font-extrabold">Seamless Operations</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-12 leading-relaxed max-w-4xl mx-auto font-light"
          >
            Professional logistics and cargo services with over 25 years of experience. 
            From air freight to customs clearance, we deliver excellence across the globe.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
          >
            {/* Primary Button - Get a Quote */}
            <Button 
              variant="default" 
              size="xl" 
              asChild 
              className="group bg-gradient-to-r from-brand-navy to-brand-teal hover:from-brand-deep hover:to-brand-teal text-white font-semibold px-10 py-5 rounded-2xl text-lg shadow-2xl hover:shadow-brand-teal/25 hover:-translate-y-1 transition-all duration-300 border-0"
            >
              <Link href="/contact" className="flex items-center gap-3 whitespace-nowrap">
                <Package className="h-6 w-6 flex-shrink-0" />
                <span>Get a Quote</span>
                <ArrowRight className="h-6 w-6 flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </Button>

            {/* Secondary Button - Track Shipment */}
            <Button
              variant="outline"
              size="xl"
              asChild
              className="bg-transparent border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-10 py-5 rounded-2xl text-lg font-semibold shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Link href="/track" className="flex items-center gap-3 whitespace-nowrap">
                <Truck className="h-6 w-6 flex-shrink-0" />
                <span>Track Shipment</span>
              </Link>
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/80"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
              <span className="font-medium">25+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
              <span className="font-medium">Global Network</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-teal rounded-full"></div>
              <span className="font-medium">On-Time Delivery</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-brand-teal cursor-pointer"
        >
          <ChevronDown className="h-8 w-8 drop-shadow-lg" />
        </motion.div>
      </motion.div>
    </section>
  )
}
