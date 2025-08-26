"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail } from "lucide-react"

export function ServicesCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-offwhite to-white wave-separator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-6">
            Ready to Optimize Your Supply Chain?
          </h2>
          <p className="text-xl text-brand-navy/70 mb-8 max-w-3xl mx-auto">
            Let our logistics experts design a customized solution that meets your specific requirements and budget.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="teal" size="xl" asChild className="group">
              <Link href="/contact">
                Get Custom Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" asChild>
              <Link href="tel:+15551234567">
                <Phone className="mr-2 h-5 w-5" />
                Speak with Expert
              </Link>
            </Button>
          </div>

          <div className="mt-8 text-brand-navy/60">
            <p className="text-sm">
              <Mail className="inline h-4 w-4 mr-1" />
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
