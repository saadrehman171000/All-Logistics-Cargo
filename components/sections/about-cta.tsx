"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Users } from "lucide-react"

export function AboutCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-navy to-brand-deep text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-aqua/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
            Ready to Partner with <span className="text-brand-aqua">ALC?</span>
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Join hundreds of satisfied clients who trust ALC for their logistics needs. Let's discuss how we can
            optimize your supply chain and drive your business forward.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="teal" size="xl" asChild className="group">
              <Link href="/contact">
                <Users className="mr-2 h-5 w-5" />
                Start Partnership
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="xl"
              asChild
              className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-brand-navy"
            >
              <Link href="/services">Learn About Our Services</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
