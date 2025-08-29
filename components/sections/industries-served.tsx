"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Factory, TestTube, Wrench, Utensils, Package, Building2, Truck, Calendar } from "lucide-react"

const industries = [
  {
    icon: Factory,
    title: "Exporters & Manufacturers",
    description: "Compliance support, buyer connections, end-to-end delivery solutions.",
    features: ["Export compliance", "Buyer connections", "End-to-end delivery", "Market entry support"]
  },
  {
    icon: TestTube,
    title: "Chemicals & Hazardous Goods",
    description: "Safety standards and strict compliance for dangerous materials.",
    features: ["Safety standards", "Strict compliance", "Specialized handling", "Regulatory expertise"]
  },
  {
    icon: Wrench,
    title: "Metals & Industrial",
    description: "Specialized handling for oversized and heavy cargo.",
    features: ["Oversized cargo", "Heavy machinery", "Specialized equipment", "Project logistics"]
  },
  {
    icon: Utensils,
    title: "Food & Beverage",
    description: "Temperature-controlled logistics for freshness and safety.",
    features: ["Temperature control", "Cold chain", "Food safety", "Perishable handling"]
  },
  {
    icon: Package,
    title: "E-Commerce & Packaged Freight",
    description: "Fast multimodal shipping and last-mile delivery solutions.",
    features: ["Multimodal shipping", "Last-mile delivery", "E-commerce fulfillment", "Package handling"]
  },
  {
    icon: Building2,
    title: "Small & Mid-Sized Businesses (SMBs)",
    description: "Affordable, transparent pricing with scalable solutions.",
    features: ["Affordable pricing", "Transparent costs", "Scalable solutions", "SMB-focused"]
  },
  {
    icon: Truck,
    title: "Freight Forwarders & 3PL/4PL Providers",
    description: "White-label logistics support and orchestration services.",
    features: ["White-label support", "Logistics orchestration", "Partner solutions", "B2B services"]
  },
  {
    icon: Calendar,
    title: "Trade Show Exhibitors",
    description: "Time-sensitive logistics for global events and exhibitions.",
    features: ["Time-sensitive delivery", "Global events", "Exhibition logistics", "Event coordination"]
  }
]

export function IndustriesServed() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-teal/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-aqua/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-6">
            Industries We Serve
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            From exporters and manufacturers to e-commerce businesses, we provide specialized logistics solutions 
            tailored to your industry's unique requirements and compliance needs.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <div key={index}>
              <Card className="h-full border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <industry.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-brand-navy mb-3">{industry.title}</h3>
                  <p className="text-brand-navy/70 text-sm mb-4 leading-relaxed">{industry.description}</p>
                  <ul className="space-y-1">
                    {industry.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-xs text-brand-navy/60">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-br from-brand-navy to-brand-deep text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Need Industry-Specific Solutions?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Our experts understand your industry's unique challenges and compliance requirements. 
              Get customized logistics solutions that fit your business needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-brand-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-teal/90 transition-colors">
                Get Industry Solutions
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Speak with Expert
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
