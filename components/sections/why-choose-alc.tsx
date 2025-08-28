"use client"

import { 
  Globe, 
  Clock, 
  Shield, 
  TrendingUp, 
  Users, 
  Award,
  CheckCircle,
  ArrowRight
} from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const features = [
  {
    icon: Globe,
    title: "Reach New Customers",
    description: "Enter new regions confidently with our market expansion expertise and local partnerships.",
    highlight: "New Markets"
  },
  {
    icon: TrendingUp,
    title: "Expand Faster",
    description: "Seamless market entry with compliance handled by our expert team.",
    highlight: "Fast Entry"
  },
  {
    icon: Shield,
    title: "Operate Smarter",
    description: "Make better routing and cost decisions with our data-driven insights and analytics.",
    highlight: "Data-Driven"
  },
  {
    icon: Users,
    title: "Partner in Growth",
    description: "We don't just ship cargo; we grow businesses with comprehensive market expansion support.",
    highlight: "Growth Partner"
  }
]

export function WhyChooseALC() {
  return (
    <div className="py-16 bg-gradient-to-br from-slate-50 via-white to-slate-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/3 to-cyan-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4">
            <CheckCircle className="h-4 w-4" />
            Why Businesses Choose ALC
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            The <span className="text-teal-600">Smart Choice</span> for Global Growth
          </h2>
          
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We don't just move cargo—we move your business forward with precision, 
            reliability, and comprehensive market expansion support.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="group">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200">
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 mb-3 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                  
                  {/* Highlight */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/10 text-teal-600 rounded-full text-xs font-medium">
                    {feature.highlight}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:20px_20px]" />
            </div>
            
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                Ready to Experience the ALC Difference?
              </h3>
              <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                Join thousands of businesses that trust ALC for their global logistics needs. 
                Let's discuss how we can optimize your supply chain and accelerate your growth.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  variant="teal" 
                  size="lg" 
                  asChild 
                  className="group bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0"
                >
                  <Link href="/quote" className="flex items-center gap-3 whitespace-nowrap">
                    <span>Get Started Today</span>
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  asChild 
                  className="border-2 border-white/40 text-white hover:bg-white hover:text-slate-900 font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/about">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
