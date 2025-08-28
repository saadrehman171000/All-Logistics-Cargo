"use client"

import { motion } from "motion/react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Plane,
  Ship,
  Warehouse,
  FileCheck,
  Clock,
  Shield,
  Globe,
  Truck,
  Package,
  BarChart3,
  CheckCircle,
  ArrowRight,
} from "lucide-react"

const services = [
  {
    id: "air-freight",
    icon: Plane,
    title: "Air Freight Services",
    description: "Fast, reliable air cargo solutions for time-sensitive shipments worldwide.",
    features: [
      "Express delivery options",
      "Real-time tracking",
      "Temperature-controlled cargo",
      "Dangerous goods handling",
      "Charter flight services",
      "Door-to-door delivery",
    ],
    benefits: [
      { icon: Clock, text: "Fastest transit times" },
      { icon: Shield, text: "Secure handling" },
      { icon: Globe, text: "Global network" },
    ],
    image: "/cargo-plane-loading.png",
  },
  {
    id: "ocean-freight",
    icon: Ship,
    title: "Ocean Freight Services",
    description: "Cost-effective sea freight solutions for large volume shipments and bulk cargo.",
    features: [
      "Full Container Load (FCL)",
      "Less than Container Load (LCL)",
      "Break bulk cargo",
      "Roll-on/Roll-off (RoRo)",
      "Project cargo handling",
      "Port-to-port services",
    ],
    benefits: [
      { icon: BarChart3, text: "Cost-effective rates" },
      { icon: Package, text: "Large capacity" },
      { icon: Shield, text: "Secure containers" },
    ],
    image: "/container-ship-ocean.png",
  },
  {
    id: "warehousing",
    icon: Warehouse,
    title: "Warehousing & Distribution",
    description: "Secure storage and distribution services with advanced inventory management.",
    features: [
      "Climate-controlled storage",
      "Inventory management systems",
      "Pick and pack services",
      "Cross-docking facilities",
      "Value-added services",
      "Distribution networks",
    ],
    benefits: [
      { icon: Shield, text: "Secure facilities" },
      { icon: BarChart3, text: "Inventory optimization" },
      { icon: Truck, text: "Fast distribution" },
    ],
    image: "/modern-warehouse-interior.png",
  },
  {
    id: "customs",
    icon: FileCheck,
    title: "Customs Clearance",
    description: "Expert customs brokerage services ensuring smooth international trade compliance.",
    features: [
      "Import/Export documentation",
      "Duty and tax calculation",
      "Compliance consulting",
      "Trade agreement utilization",
      "Automated clearance systems",
      "Regulatory updates",
    ],
    benefits: [
      { icon: CheckCircle, text: "Compliance guaranteed" },
      { icon: Clock, text: "Fast processing" },
      { icon: Shield, text: "Risk mitigation" },
    ],
    image: "/customs-documentation.png",
  },
]

export function ServicesGrid() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 sm:mb-12 md:mb-16"
        >
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy mb-3 sm:mb-4 px-2">Our Services</h2>
          <p className="text-sm sm:text-base md:text-lg text-brand-navy/70 max-w-3xl mx-auto px-4 sm:px-6">
            Comprehensive logistics solutions tailored to meet your specific business requirements.
          </p>
        </motion.div>

        <div className="space-y-12 sm:space-y-16 md:space-y-20">
          {services.map((service, index) => {
            const Icon = service.icon
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center ${
                  !isEven ? "lg:grid-flow-col-dense" : ""
                }`}
              >
                {/* Content */}
                <div className={!isEven ? "lg:col-start-2" : ""}>
                  <Card className="h-full border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300">
                    <CardHeader className="px-4 sm:px-6 py-4 sm:py-6">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                        </div>
                        <CardTitle className="text-lg sm:text-xl md:text-2xl leading-tight">{service.title}</CardTitle>
                      </div>
                      <p className="text-brand-navy/70 text-sm sm:text-base md:text-lg leading-relaxed">{service.description}</p>
                    </CardHeader>
                    <CardContent className="px-4 sm:px-6 py-4 sm:py-6 space-y-4 sm:space-y-6">
                      {/* Features */}
                      <div>
                        <h4 className="font-heading font-semibold text-brand-navy mb-2 sm:mb-3 text-sm sm:text-base md:text-lg">Key Features:</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-start gap-1.5 sm:gap-2">
                              <CheckCircle className="h-3 w-3 sm:h-4 sm:w-4 text-brand-teal flex-shrink-0 mt-0.5" />
                              <span className="text-brand-navy/80 text-xs sm:text-sm leading-relaxed">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Benefits */}
                      <div>
                        <h4 className="font-heading font-semibold text-brand-navy mb-2 sm:mb-3 text-sm sm:text-base md:text-lg">Benefits:</h4>
                        <div className="space-y-1.5 sm:space-y-2">
                          {service.benefits.map((benefit, idx) => {
                            const BenefitIcon = benefit.icon
                            return (
                              <div key={idx} className="flex items-center gap-2 sm:gap-3">
                                <BenefitIcon className="h-4 w-4 sm:h-5 sm:w-5 text-brand-teal flex-shrink-0" />
                                <span className="text-brand-navy/80 text-xs sm:text-sm md:text-base">{benefit.text}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>

                      <Button variant="teal" className="group w-full sm:w-auto text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3">
                        <Link href="/contact" className="flex items-center justify-center w-full">
                          <span className="truncate">Get Quote for {service.title.split(' ')[0]} Services</span>
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                {/* Image */}
                <div className={!isEven ? "lg:col-start-1 lg:row-start-1" : ""}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                    className="relative rounded-2xl overflow-hidden shadow-xl"
                  >
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={600}
                      height={400}
                      className="w-full h-48 sm:h-64 md:h-80 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 to-transparent" />
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
