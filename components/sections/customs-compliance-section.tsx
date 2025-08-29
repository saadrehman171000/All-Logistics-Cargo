"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Calculator, Shield, Clock, Globe, CheckCircle, AlertTriangle, TrendingUp } from "lucide-react"

const customsServices = [
  {
    icon: FileText,
    title: "Documentation & Filing",
    description: "Complete customs documentation preparation and electronic filing services.",
    features: ["Commercial invoices", "Packing lists", "Certificates of origin", "Electronic filing"]
  },
  {
    icon: Calculator,
    title: "Duty Calculation",
    description: "Accurate duty and tax calculations using our advanced compliance tools.",
    features: ["HS code classification", "Duty rate lookup", "Tax calculations", "Cost optimization"]
  },
  {
    icon: Shield,
    title: "Compliance Management",
    description: "Ensuring adherence to all import/export regulations and requirements.",
    features: ["Regulatory updates", "Compliance audits", "Risk assessment", "Training support"]
  }
]

const complianceAreas = [
  {
    icon: Globe,
    title: "Import Compliance",
    description: "Full import documentation, classification, and clearance services."
  },
  {
    icon: TrendingUp,
    title: "Export Compliance",
    description: "Export documentation, licensing, and regulatory compliance."
  },
  {
    icon: Clock,
    title: "Fast Track Clearance",
    description: "Expedited customs clearance for time-sensitive shipments."
  },
  {
    icon: AlertTriangle,
    title: "Risk Management",
    description: "Identifying and mitigating compliance risks proactively."
  }
]

const industries = [
  "Electronics & Technology",
  "Pharmaceuticals & Healthcare",
  "Food & Beverage",
  "Textiles & Apparel",
  "Automotive & Machinery",
  "Chemicals & Materials"
]

export function CustomsComplianceSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-6">
            Customs & Compliance
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            Expert customs clearance and compliance services to ensure smooth cross-border trade. 
            Our team handles all documentation, classification, and regulatory requirements.
          </p>
        </motion.div>

        {/* Core Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
        >
          {customsServices.map((service, index) => (
            <Card key={index} className="border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mb-6">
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
          ))}
        </motion.div>

        {/* Compliance Areas */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-12">
            Comprehensive Compliance Solutions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {complianceAreas.map((area, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <area.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="font-heading font-bold text-brand-navy mb-2">{area.title}</h4>
                <p className="text-brand-navy/70 text-sm leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Industries Served */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-8">
            Industries We Specialize In
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <div key={index} className="bg-brand-offwhite rounded-xl p-4 text-center">
                <span className="text-brand-navy font-medium text-sm">{industry}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-br from-green-600 to-blue-600 text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Need Customs Expertise?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Get professional customs clearance, compliance support, and duty optimization for your international trade.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Get Customs Quote
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Compliance Consultation
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
