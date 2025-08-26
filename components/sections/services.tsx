"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Plane, Ship, Warehouse, FileCheck, ArrowRight } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Air Freight",
    description: "Fast and reliable air cargo services worldwide with real-time tracking and competitive rates.",
    href: "/services#air-freight",
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    description: "Cost-effective sea freight solutions for large shipments with full container and LCL options.",
    href: "/services#ocean-freight",
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Secure storage and distribution services with advanced inventory management systems.",
    href: "/services#warehousing",
  },
  {
    icon: FileCheck,
    title: "Customs Clearance",
    description: "Expert customs brokerage services ensuring smooth and compliant international trade.",
    href: "/services#customs",
  },
]

export function Services() {
  return (
    <section className="py-20 bg-white wave-separator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            Comprehensive Logistics Solutions
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            From air freight to customs clearance, we provide end-to-end logistics services tailored to your business
            needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card
                  hover
                  className="h-full group cursor-pointer border-2 border-transparent hover:border-brand-teal/30 hover:glow-teal transition-all duration-300"
                >
                  <CardContent className="p-8 text-center h-full flex flex-col">
                    <div className="mb-6">
                      <div className="w-16 h-16 mx-auto bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-brand-navy mb-4">{service.title}</h3>
                    <p className="text-brand-navy/70 mb-6 flex-grow leading-relaxed">{service.description}</p>
                    <Link
                      href={service.href}
                      className="inline-flex items-center text-brand-teal hover:text-brand-navy font-medium group-hover:translate-x-1 transition-all duration-200"
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
