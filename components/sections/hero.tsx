"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Package, Truck, ChevronDown, Globe, TrendingUp, Users, Award } from "lucide-react"
import Image from "next/image"

const floatingStats = [
  { icon: Globe, number: "150+", label: "Countries", color: "from-blue-500 to-cyan-500" },
  { icon: TrendingUp, number: "25+", label: "Years", color: "from-emerald-500 to-teal-500" },
  { icon: Users, number: "1000+", label: "Clients", color: "from-purple-500 to-pink-500" },
  { icon: Award, number: "99.8%", label: "Success", color: "from-orange-500 to-red-500" }
]

export function Hero() {
  return (
    <section className="relative min-h-[95vh] sm:min-h-[85vh] flex items-center justify-center overflow-hidden py-8 sm:py-0">
      {/* Simplified Background - Single High-Quality Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/image1.png"
          alt="Logistics background"
          fill
          className="object-cover"
          priority
        />
        
        {/* Stronger overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/85 via-[#0A2540]/75 to-[#0A2540]/65" />
        
        {/* Single subtle floating element */}
        <div className="absolute top-20 right-20 w-24 h-24 border border-brand-teal/20 rounded-full opacity-40 animate-pulse" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8 sm:py-0">
        <div className="max-w-5xl mx-auto">
          {/* Main Headline with Strong Text Shadows */}
          <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 leading-tight drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
            We Don't Just Ship Cargo.
            <br />
            <span className="bg-gradient-to-r from-brand-teal via-brand-aqua to-brand-teal bg-clip-text text-transparent drop-shadow-[0_4px_8px_rgba(0,0,0,0.9)]">
              We Build Pathways
            </span>
            <br />
            <span className="text-white">to New Markets.</span>
          </h1>

          {/* Subheadline with Text Shadow */}
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-4 sm:mb-6 leading-relaxed max-w-3xl mx-auto font-light px-2 drop-shadow-[0_3px_6px_rgba(0,0,0,0.8)]">
            At All Logistics Cargo (ALC), freight is just the beginning. We're a complete logistics and export trading partner, helping businesses expand globally, break barriers, and grow without limits.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-6 sm:mb-10">
            {/* Primary Button - Request a Quote */}
            <Button 
              variant="teal" 
              size="lg" 
              asChild 
              className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-sm sm:text-base font-semibold shadow-xl hover:shadow-brand-teal/50 transform hover:scale-105 transition-all duration-300"
            >
              <Link href="/quote" className="flex items-center gap-2 whitespace-nowrap">
                <Package className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span>Request a Quote</span>
                <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </Button>

            {/* Secondary Button - Login to Portal */}
            <Button
              variant="outline"
              size="lg"
              asChild
              className="w-full sm:w-auto bg-white/15 border-2 border-white/40 text-white hover:bg-white hover:text-brand-navy hover:border-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-sm sm:text-base font-semibold shadow-lg hover:shadow-white/30 transform hover:scale-105 transition-all duration-300 backdrop-blur-sm"
            >
              <Link href="/portal" className="flex items-center gap-2 whitespace-nowrap">
                <Truck className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                <span>Login to Portal</span>
              </Link>
            </Button>
          </div>

          {/* Simplified Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-4">
            {floatingStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="group"
                >
                  <div className="bg-white/15 backdrop-blur-md rounded-xl p-2 sm:p-3 border border-white/30 hover:border-brand-teal/50 transition-all duration-300 hover:scale-105">
                    <div className={`w-8 h-8 sm:w-10 sm:h-10 mx-auto mb-1 sm:mb-2 bg-gradient-to-br ${stat.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                    </div>
                    <div className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.7)]">{stat.number}</div>
                    <div className="text-xs text-white/90 font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">{stat.label}</div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Trust Indicators with Text Shadows */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 text-white/90 px-2 sm:px-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-teal rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">Export Trading Advantage</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-aqua rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">Global Market Access</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-brand-teal rounded-full animate-pulse"></div>
              <span className="text-xs sm:text-sm font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">End-to-End Solutions</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 transform -translate-x-1/2">
        <div className="text-brand-teal cursor-pointer">
          <div className="flex flex-col items-center gap-1">
            <span className="text-xs text-white/80 font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">Scroll to explore</span>
            <ChevronDown className="h-5 w-5 sm:h-6 sm:w-6 drop-shadow-lg animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
