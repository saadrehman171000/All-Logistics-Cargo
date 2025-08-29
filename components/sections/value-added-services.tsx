"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, Brain, Calendar, Package, Users, Building2, CheckCircle, Zap } from "lucide-react"

const valueAddedServices = [
  {
    icon: TrendingUp,
    title: "Export Trading & Market Entry",
    description: "Connect with buyers, finance solutions, simplify expansion into new markets.",
    features: ["Buyer connections", "Finance solutions", "Market entry support", "Trade facilitation"]
  },
  {
    icon: Brain,
    title: "Audits & Predictive Intelligence",
    description: "Independent cost checks and smarter routing using advanced analytics.",
    features: ["Cost audits", "Predictive routing", "Performance analytics", "Optimization insights"]
  },
  {
    icon: Calendar,
    title: "Trade Show Logistics",
    description: "Secure, on-time delivery for events worldwide with specialized handling.",
    features: ["Event logistics", "Time-sensitive delivery", "Global coordination", "Specialized handling"]
  },
  {
    icon: Package,
    title: "Specialized Handling",
    description: "Hazardous, temperature-controlled, oversized, and e-commerce cargo solutions.",
    features: ["Hazardous materials", "Temperature control", "Oversized cargo", "E-commerce handling"]
  },
  {
    icon: Users,
    title: "Packers & Movers",
    description: "Professional relocation and courier services for personal and business needs.",
    features: ["Relocation services", "Courier services", "Personal moves", "Business relocations"]
  },
  {
    icon: Building2,
    title: "Enterprise Solutions",
    description: "Bulk transportation, supply chain management, and API integrations.",
    features: ["Bulk transport", "Supply chain management", "API integrations", "Enterprise support"]
  }
]

export function ValueAddedServices() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-10 w-32 h-32 bg-brand-teal/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-40 h-40 bg-brand-aqua/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-6">
            Value-Added Services
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            Beyond core logistics, we provide specialized services that add value to your supply chain 
            and help you expand into new markets with confidence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valueAddedServices.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300 group">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-navy mb-4">{service.title}</h3>
                  <p className="text-brand-navy/70 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm text-brand-navy/80">
                        <CheckCircle className="w-4 h-4 text-brand-teal mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-br from-brand-navy to-brand-deep text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Ready to Add Value to Your Supply Chain?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Our value-added services go beyond basic logistics to help you optimize costs, 
              expand markets, and gain competitive advantages.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-brand-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-teal/90 transition-colors">
                Explore Value Services
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Get Custom Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
