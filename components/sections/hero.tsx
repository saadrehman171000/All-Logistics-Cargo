"use client"

import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-brand-navy via-brand-deep to-brand-charcoal py-20 lg:py-24 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/5 via-transparent to-brand-aqua/5" />
      
      <div className="relative z-10 container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Content */}
          <div className="flex flex-col space-y-6 lg:space-y-8 text-center lg:text-left">
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-white">
                <span className="block mb-2">We Don&apos;t Just Ship Cargo.</span>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-teal via-brand-aqua to-brand-teal">
                  We Build Pathways to New Markets.
                </span>
              </h1>
            </div>

            {/* Subcopy */}
            <div className="max-w-2xl mx-auto lg:mx-0">
              <p className="text-base sm:text-lg lg:text-xl text-gray-200 leading-relaxed font-medium">
                ALC is your end-to-end logistics and export trading partner—helping brands expand globally, break barriers, and grow without limits.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link 
                href="/quote" 
                className="group px-6 py-3 bg-brand-teal text-white rounded-full font-semibold text-base shadow-lg hover:shadow-brand-teal/25 hover:bg-brand-aqua transform hover:-translate-y-1 transition-all duration-300 ease-out min-w-[180px] text-center"
              >
                Request a Quote
              </Link>
              <Link 
                href="/portal" 
                className="group px-6 py-3 border-2 border-white/30 text-white bg-white/10 backdrop-blur-sm rounded-full font-semibold text-base hover:bg-white hover:text-brand-navy hover:border-white transform hover:-translate-y-1 transition-all duration-300 ease-out min-w-[180px] text-center"
              >
                Login to Portal
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 max-w-2xl mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start space-y-1 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-brand-teal/40 transition-all duration-300 group">
                <div className="w-2 h-2 bg-brand-teal rounded-full group-hover:scale-125 transition-transform duration-300" />
                <div className="text-lg font-bold text-white">150+</div>
                <div className="text-xs text-gray-300 font-medium">Countries</div>
              </div>
              <div className="flex flex-col items-center lg:items-start space-y-1 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-brand-aqua/40 transition-all duration-300 group">
                <div className="w-2 h-2 bg-brand-aqua rounded-full group-hover:scale-125 transition-transform duration-300" />
                <div className="text-lg font-bold text-white">25+</div>
                <div className="text-xs text-gray-300 font-medium">Years</div>
              </div>
              <div className="flex flex-col items-center lg:items-start space-y-1 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-purple-400/40 transition-all duration-300 group">
                <div className="w-2 h-2 bg-purple-400 rounded-full group-hover:scale-125 transition-transform duration-300" />
                <div className="text-lg font-bold text-white">1000+</div>
                <div className="text-xs text-gray-300 font-medium">Clients</div>
              </div>
              <div className="flex flex-col items-center lg:items-start space-y-1 p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-orange-400/40 transition-all duration-300 group">
                <div className="w-2 h-2 bg-orange-400 rounded-full group-hover:scale-125 transition-transform duration-300" />
                <div className="text-lg font-bold text-white">99.8%</div>
                <div className="text-xs text-gray-300 font-medium">Success</div>
              </div>
            </div>
          </div>

          {/* Right Column - Image Collage */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl aspect-square">
              {/* Main Image Container */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 to-brand-aqua/20 rounded-2xl p-2">
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-xl border border-white/20">
                  <Image 
                    src="/images/Image1_2.jpg" 
                    alt="Logistics operations - cargo containers and aircraft" 
                    fill 
                    className="object-cover"
                    priority
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating Image */}
              <div className="absolute -bottom-6 -right-6 w-3/5 h-3/5 bg-gradient-to-br from-brand-aqua/20 to-brand-teal/20 rounded-xl p-2 shadow-xl border border-white/20">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <Image 
                    src="/images/Image3_4.jpg" 
                    alt="Container ship and port operations" 
                    fill 
                    className="object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-3 -left-3 w-6 h-6 bg-brand-teal rounded-full opacity-60 animate-pulse" />
              <div className="absolute top-1/2 -right-1 w-3 h-3 bg-brand-aqua rounded-full opacity-80 animate-pulse delay-1000" />
              <div className="absolute bottom-1/4 -left-1 w-4 h-4 bg-purple-400 rounded-full opacity-60 animate-pulse delay-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
