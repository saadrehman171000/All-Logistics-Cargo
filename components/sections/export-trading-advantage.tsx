"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Globe, TrendingUp, Users, Shield, Zap, Target } from "lucide-react"
import Link from "next/link"

const exportImages = [
  "/images/image1.png",
  "/images/image2.png", 
  "/images/image3.png",
  "/images/image4.jpeg"
]

const advantages = [
  {
    icon: Globe,
    title: "Global Market Access",
    description: "We connect U.S. businesses with buyers and distributors overseas, opening doors to new markets and opportunities.",
    highlight: "150+ Countries"
  },
  {
    icon: Users,
    title: "Sales Partnership",
    description: "We act as your sales partner abroad, representing your products in new markets with local expertise.",
    highlight: "Local Presence"
  },
  {
    icon: TrendingUp,
    title: "Barrier Removal",
    description: "We can purchase and resell your goods internationally, removing entry barriers and simplifying market expansion.",
    highlight: "Zero Barriers"
  },
  {
    icon: Shield,
    title: "Compliance Handled",
    description: "Export compliance concierge service ensures smooth operations while we handle all paperwork and regulations.",
    highlight: "100% Compliant"
  },
  {
    icon: Zap,
    title: "Predictive Intelligence",
    description: "Data insights for smarter trade decisions with predictive lane intelligence and market analysis.",
    highlight: "AI-Powered"
  },
  {
    icon: Target,
    title: "Trade Show Support",
    description: "Showcase your products globally with comprehensive trade show logistics and on-time delivery.",
    highlight: "Global Visibility"
  }
]

export function ExportTradingAdvantage() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/3 to-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4 animate-fade-in">
            <Globe className="h-4 w-4" />
            Export Trading Advantage
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 animate-fade-in-up">
            Beyond <span className="text-teal-600">Freight Forwarding</span>
            <br />
            <span className="text-slate-700">We're Your Growth Partner</span>
          </h2>
          
          <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up">
            At ALC, we don't just move cargo—we unlock global opportunities. Our export trading advantage transforms 
            traditional logistics into comprehensive market expansion solutions that drive business growth.
          </p>
        </div>

        {/* Image Grid Showcase */}
        <div className="mb-12 animate-fade-in-up">
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-slate-800 mb-3">Global Reach in Action</h3>
            <p className="text-slate-600 text-sm">See how we connect businesses across continents</p>
          </div>
          
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-3xl blur-2xl" />
            
            {/* Simple Image Grid */}
            <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 border border-slate-200/50 shadow-2xl">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {exportImages.map((image, index) => (
                  <div key={index} className="group">
                    <div className="aspect-square rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                      <img
                        src={image}
                        alt={`Global trade image ${index + 1}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Advantages Grid */}
        <div className="mb-12 animate-fade-in-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon
              return (
                <div key={advantage.title} className="group animate-fade-in-up">
                  <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200 relative overflow-hidden">
                    {/* Hover effect background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Icon */}
                    <div className="relative z-10 w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-7 w-7 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-teal-600 transition-colors duration-300">
                        {advantage.title}
                      </h3>
                      <p className="text-slate-600 mb-3 leading-relaxed text-sm">
                        {advantage.description}
                      </p>
                      
                      {/* Highlight */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-600 rounded-full text-xs font-medium">
                        {advantage.highlight}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center animate-fade-in-up">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Ready to Expand Your Global Reach?
              </h3>
              <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                Join the businesses already leveraging ALC's export trading advantage to enter new markets, 
                connect with global buyers, and accelerate international growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  variant="teal" 
                  size="lg" 
                  asChild 
                  className="group bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0"
                >
                  <Link href="/quote" className="flex items-center gap-3 whitespace-nowrap">
                    <span>Start Global Expansion</span>
                    <ArrowRight className="h-4 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  asChild 
                  className="border-2 border-white/40 text-white hover:bg-white hover:text-slate-900 font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/services">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
