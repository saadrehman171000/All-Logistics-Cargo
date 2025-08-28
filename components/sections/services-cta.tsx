"use client"

import { motion } from "motion/react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail } from "lucide-react"

export function ServicesCTA() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-brand-offwhite to-white wave-separator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy mb-4 sm:mb-6 px-2">
            Ready to Optimize Your Supply Chain?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-brand-navy/70 mb-6 sm:mb-8 max-w-3xl mx-auto px-4 sm:px-6">
            Let our logistics experts design a customized solution that meets your specific requirements and budget.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <Button variant="teal" size="lg" asChild className="group w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
              <Link href="/contact" className="flex items-center justify-center">
                <span className="truncate">Get Custom Quote</span>
                <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto text-sm sm:text-base px-6 sm:px-8 py-3 sm:py-4">
              <Link href="tel:+15551234567" className="flex items-center justify-center">
                <Phone className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span className="truncate">Speak with Expert</span>
              </Link>
            </Button>
          </div>

          <div className="mt-6 sm:mt-8 text-brand-navy/60 px-4">
            <p className="text-xs sm:text-sm">
              <Mail className="inline h-3 w-3 sm:h-4 sm:w-4 mr-1" />
              Or email us at{" "}
              <Link href="mailto:info@alllogisticscargo.com" className="text-brand-teal hover:underline">
                info@alllogisticscargo.com
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
