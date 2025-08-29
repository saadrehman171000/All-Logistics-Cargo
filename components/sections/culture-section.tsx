"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, TrendingUp, Heart, Globe, Leaf, CheckCircle } from "lucide-react"

const cultureValues = [
  {
    icon: Shield,
    title: "Stability",
    description: "Nearly three decades in business, weathering industry shifts and market changes."
  },
  {
    icon: Users,
    title: "People-First",
    description: "Every shipment represents customer trust, handled with care and attention."
  },
  {
    icon: TrendingUp,
    title: "Collaboration & Accountability",
    description: "Seamless teamwork across regions and time zones with clear responsibility."
  },
  {
    icon: Heart,
    title: "Continuous Learning",
    description: "Staying ahead of global trade regulations and industry trends."
  },
  {
    icon: Globe,
    title: "Heritage & Innovation",
    description: "Honoring 1996 roots while embracing modern solutions and technology."
  }
]

const coreValues = [
  {
    icon: Shield,
    title: "Integrity",
    description: "Transparent pricing and honest communication since 1996."
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "Simplifying logistics with technology like TradeHub and predictive intelligence."
  },
  {
    icon: CheckCircle,
    title: "Reliability",
    description: "On-time delivery every time, building trust through consistent performance."
  },
  {
    icon: Users,
    title: "Partnership",
    description: "Acting as an extension of our customers' teams, not just a service provider."
  },
  {
    icon: Globe,
    title: "Global Mindset",
    description: "Breaking down borders to open new markets and opportunities."
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Offering eco-friendly solutions and measurable carbon reductions."
  }
]

export function CultureSection() {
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
            Our Culture & Values
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto leading-relaxed">
            Our culture is built on nearly three decades of trust, innovation, and customer-first thinking. 
            We combine the stability of experience with the agility of modern technology.
          </p>
        </div>

        {/* Core Values */}
        <div className="mb-16">
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-12">
            Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((value, index) => (
              <Card key={index} className="border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-brand-navy mb-2">{value.title}</h4>
                  <p className="text-brand-navy/70 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Culture Elements */}
        <div className="mb-16">
          <h3 className="font-heading text-2xl font-bold text-brand-navy text-center mb-12">
            What Makes Us Different
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cultureValues.map((value, index) => (
              <Card key={index} className="border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-brand-teal to-brand-aqua rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="font-heading font-bold text-brand-navy mb-2">{value.title}</h4>
                  <p className="text-brand-navy/70 text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-brand-navy to-brand-deep text-white rounded-2xl p-8 lg:p-12">
            <h3 className="font-heading text-2xl md:text-3xl font-bold mb-4">
              Join Our Culture of Excellence
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Experience the difference that nearly three decades of trust, innovation, and customer-first thinking makes. 
              Partner with a company that values your success as much as you do.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-brand-teal text-white px-8 py-3 rounded-lg font-semibold hover:bg-brand-teal/90 transition-colors">
                Partner With Us
              </button>
              <button className="bg-white/10 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
