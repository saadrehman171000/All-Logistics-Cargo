"use client"

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { ArrowRight, Play, Globe, TrendingUp, Shield, Zap } from 'lucide-react'

// Animated stat card component
function AnimatedStat({ number, label, icon: Icon, color, delay = 0 }: {
  number: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="flex flex-col items-center lg:items-start space-y-2 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-brand-teal/40 transition-all duration-300 group cursor-pointer hover:bg-white/20"
    >
      <div className={`w-3 h-3 ${color} rounded-full group-hover:scale-125 transition-transform duration-300`} />
      <div className="flex items-center space-x-2">
        <Icon className="h-4 w-4 text-white/60 group-hover:text-white transition-colors duration-300" />
        <div className="text-lg font-bold text-white">
          {number}
        </div>
      </div>
      <div className="text-xs text-gray-300 font-medium text-center lg:text-left">{label}</div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-brand-navy via-brand-deep to-brand-charcoal py-16 sm:py-18 lg:py-20 overflow-hidden min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] flex items-center">
      {/* Simple Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/10 via-transparent to-brand-aqua/10" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column - Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 sm:space-y-7 lg:space-y-8 xl:space-y-10 text-center lg:text-left"
          >
            {/* Headline */}
            <div className="space-y-4 sm:space-y-5 lg:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight text-white">
                  <span className="block mb-2 sm:mb-3 relative">
                    Logistics Built for Growth.
                    <motion.div
                      className="absolute -bottom-1 sm:-bottom-2 left-0 h-0.5 sm:h-1 bg-gradient-to-r from-brand-teal to-brand-aqua rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 0.8, delay: 0.8 }}
                    />
                  </span>
                </h1>
              </motion.div>
            </div>

            {/* Subcopy */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto lg:mx-0"
            >
              <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-200 leading-relaxed font-medium">
                Smart logistics solutions with real-time visibility, global reach, and proven expertise.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5 lg:gap-6 pt-2 sm:pt-3 lg:pt-4"
            >
              <Link 
                href="/quote" 
                className="group relative px-6 sm:px-7 lg:px-8 py-3 sm:py-3.5 lg:py-4 bg-gradient-to-r from-brand-teal to-brand-aqua text-white rounded-full font-semibold text-sm sm:text-base lg:text-lg shadow-lg hover:shadow-brand-teal/40 transform hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300 ease-out min-w-[150px] sm:min-w-[170px] lg:min-w-[200px] text-center overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Get an Instant Quote
                  <ArrowRight className="ml-1.5 sm:ml-2 h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </Link>
              
              <Link 
                href="/portal" 
                className="group relative px-6 sm:px-7 lg:px-8 py-3 sm:py-3.5 lg:py-4 border-2 border-white/40 text-white bg-white/10 backdrop-blur-sm rounded-full font-semibold text-sm sm:text-base lg:text-lg hover:bg-white hover:text-brand-navy hover:border-white transform hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300 ease-out min-w-[150px] sm:min-w-[170px] lg:min-w-[200px] text-center overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Play className="mr-1.5 sm:mr-2 h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5" />
                  Login to Dashboard
                </span>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 lg:gap-4 pt-4 sm:pt-6 lg:pt-8 max-w-lg sm:max-w-xl lg:max-w-2xl mx-auto lg:mx-0"
            >
              <AnimatedStat number="150+" label="Countries" icon={Globe} color="bg-brand-teal" delay={0} />
              <AnimatedStat number="25+" label="Years" icon={Shield} color="bg-brand-aqua" delay={0.1} />
              <AnimatedStat number="1000+" label="Clients" icon={TrendingUp} color="bg-purple-400" delay={0.2} />
              <AnimatedStat number="99.8%" label="Success" icon={Zap} color="bg-orange-400" delay={0.3} />
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl aspect-square">
              
              {/* Main Image */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-brand-teal/30 to-brand-aqua/30 rounded-2xl sm:rounded-3xl p-2 sm:p-3 md:p-4 shadow-xl sm:shadow-2xl border border-white/30 hover:border-brand-teal/50 transition-all duration-500 group"
              >
                <div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden">
                  <Image 
                    src="/images/Image1_2.jpg" 
                    alt="Logistics operations - cargo containers and aircraft" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  
                  {/* Info card */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-white/90 backdrop-blur-sm rounded-lg p-2 sm:p-3 shadow-lg"
                  >
                    <div className="text-xs font-semibold text-brand-navy">Global Operations</div>
                    <div className="text-xs text-brand-navy/70">24/7 Support</div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Secondary Image */}
              <motion.div 
                className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 md:-bottom-10 md:-right-10 w-2/3 h-2/3 sm:w-3/4 sm:h-3/4 bg-gradient-to-br from-brand-aqua/40 to-brand-teal/40 rounded-xl sm:rounded-2xl p-2 sm:p-3 md:p-4 shadow-lg sm:shadow-xl md:shadow-2xl border border-white/30 hover:border-brand-aqua/50 transition-all duration-500 group"
              >
                <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden">
                  <Image 
                    src="/images/Image3_4.jpg" 
                    alt="Container ship and port operations" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                    className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 bg-white/90 backdrop-blur-sm rounded-lg p-1.5 sm:p-2 shadow-lg"
                  >
                    <div className="text-xs font-semibold text-brand-navy">Port Operations</div>
                    <div className="text-xs text-brand-navy/70">Worldwide Network</div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Third Image */}
              <motion.div 
                className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 md:-top-8 md:-left-8 w-1/2 h-1/2 sm:w-3/5 sm:h-3/5 bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded-lg sm:rounded-xl p-2 sm:p-3 shadow-lg sm:shadow-xl border border-white/20 hover:border-purple-400/50 transition-all duration-500 group"
              >
                <div className="relative w-full h-full rounded-md sm:rounded-lg overflow-hidden">
                  <Image 
                    src="/images/image1.png" 
                    alt="Air freight operations" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
