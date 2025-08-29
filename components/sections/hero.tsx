"use client"

import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { ArrowRight, Play, Globe, TrendingUp, Shield, Zap, ChevronDown } from 'lucide-react'

// Floating particle component
function FloatingParticle({ delay = 0, duration = 20, className = "" }: {
  delay?: number
  duration?: number
  className?: string
}) {
  return (
    <motion.div
      className={`absolute w-2 h-2 bg-brand-teal/60 rounded-full ${className}`}
      animate={{
        y: [-20, 20, -20],
        x: [-10, 10, -10],
        opacity: [0.3, 1, 0.3],
        scale: [0.5, 1, 0.5],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  )
}

// Animated stat card component
function AnimatedStat({ number, label, icon: Icon, color, delay = 0 }: {
  number: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  color: string
  delay?: number
}) {
  const [isInView, setIsInView] = useState(false)
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      onViewportEnter={() => setIsInView(true)}
      className="flex flex-col items-center lg:items-start space-y-2 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:border-brand-teal/40 transition-all duration-300 group cursor-pointer hover:bg-white/20"
    >
      <div className={`w-3 h-3 ${color} rounded-full group-hover:scale-125 transition-transform duration-300`} />
      <div className="flex items-center space-x-2">
        <Icon className="h-4 w-4 text-white/60 group-hover:text-white transition-colors duration-300" />
        <motion.div 
          className="text-lg font-bold text-white"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ duration: 0.5, delay: delay + 0.3 }}
        >
          {number}
        </motion.div>
      </div>
      <div className="text-xs text-gray-300 font-medium text-center lg:text-left">{label}</div>
    </motion.div>
  )
}

export function Hero() {
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 300], [0, -50])
  const y2 = useTransform(scrollY, [0, 300], [0, 50])
  const y3 = useTransform(scrollY, [0, 300], [0, -30])
  
  const springY1 = useSpring(y1, { stiffness: 100, damping: 30 })
  const springY2 = useSpring(y2, { stiffness: 100, damping: 30 })
  const springY3 = useSpring(y3, { stiffness: 100, damping: 30 })

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="relative bg-gradient-to-b from-brand-navy via-brand-deep to-brand-charcoal py-16 sm:py-18 lg:py-20 overflow-hidden min-h-[70vh] sm:min-h-[75vh] lg:min-h-[80vh] flex items-center">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Animated gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/10 via-transparent to-brand-aqua/10" />
        
        {/* Floating geometric shapes */}
        <motion.div 
          className="absolute top-16 sm:top-18 lg:top-20 left-16 sm:left-18 lg:left-20 w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 border border-brand-teal/20 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div 
          className="absolute bottom-16 sm:bottom-18 lg:bottom-20 right-16 sm:right-18 lg:right-20 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 border border-brand-aqua/20 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(29, 181, 176, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Floating particles */}
        <FloatingParticle delay={0} className="top-1/4 left-1/4" />
        <FloatingParticle delay={2} className="top-1/3 right-1/4" />
        <FloatingParticle delay={4} className="bottom-1/4 left-1/3" />
        <FloatingParticle delay={6} className="bottom-1/3 right-1/3" />
        <FloatingParticle delay={8} className="top-1/2 left-1/2" />
      </div>

      {/* Mouse-following glow effect */}
      <motion.div
        className="absolute w-80 h-80 sm:w-88 sm:h-88 lg:w-96 lg:h-96 bg-brand-teal/5 rounded-full blur-3xl pointer-events-none"
        animate={{
          x: mousePosition.x - (window.innerWidth < 640 ? 160 : window.innerWidth < 1024 ? 176 : 192),
          y: mousePosition.y - (window.innerWidth < 640 ? 160 : window.innerWidth < 1024 ? 176 : 192),
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
      />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 items-center">
          
          {/* Left Column - Enhanced Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-6 sm:space-y-7 lg:space-y-8 xl:space-y-10 text-center lg:text-left"
          >
            {/* Enhanced Headline with staggered animation */}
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

            {/* Enhanced Subcopy with typing effect */}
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

            {/* Enhanced CTA Buttons with hover effects */}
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
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-brand-aqua to-brand-teal"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
              
              <Link 
                href="/portal" 
                className="group relative px-6 sm:px-7 lg:px-8 py-3 sm:py-3.5 lg:py-4 border-2 border-white/40 text-white bg-white/10 backdrop-blur-sm rounded-full font-semibold text-sm sm:text-base lg:text-lg hover:bg-white hover:text-brand-navy hover:border-white transform hover:-translate-y-1 lg:hover:-translate-y-2 transition-all duration-300 ease-out min-w-[150px] sm:min-w-[170px] lg:min-w-[200px] text-center overflow-hidden"
              >
                <span className="relative z-10 flex items-center justify-center">
                  <Play className="mr-1.5 sm:mr-2 h-4 w-4 sm:h-4.5 sm:w-4.5 lg:h-5 lg:w-5" />
                  Login to Dashboard
                </span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Link>
            </motion.div>

            {/* Enhanced Stats with icons and animations */}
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

          {/* Right Column - Enhanced Image Collage with parallax */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl aspect-square">
              
              {/* Main Image Container - Mobile optimized */}
              <motion.div 
                style={{ y: springY1 }}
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
                  {/* Enhanced overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  
                  {/* Floating info card - Mobile optimized */}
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

              {/* Floating Image - Mobile optimized positioning */}
              <motion.div 
                style={{ y: springY2 }}
                className="absolute -bottom-6 -right-6 sm:-bottom-8 sm:-right-8 md:-bottom-10 md:-right-10 w-2/3 h-2/3 sm:w-3/4 sm:h-3/4 bg-gradient-to-br from-brand-aqua/40 to-brand-teal/40 rounded-xl sm:rounded-2xl p-2 sm:p-3 md:p-4 shadow-lg sm:shadow-xl md:shadow-2xl border border-white/30 hover:border-brand-aqua/50 transition-all duration-500 group"
              >
                <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden">
                  <Image 
                    src="/images/Image3_4.jpg" 
                    alt="Container ship and port operations" 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Enhanced overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  
                  {/* Floating info card - Mobile optimized */}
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

              {/* Additional floating image - Mobile optimized positioning */}
              <motion.div 
                style={{ y: springY3 }}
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

              {/* Enhanced Decorative Elements - Mobile optimized sizes */}
              <motion.div 
                className="absolute -top-2 -left-2 sm:-top-4 sm:-left-4 w-4 h-4 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-brand-teal rounded-full opacity-80"
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <motion.div 
                className="absolute top-1/2 -right-1 sm:-right-2 w-2 h-2 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-brand-aqua rounded-full opacity-90"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.9, 1, 0.9]
                }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
              />
              <motion.div 
                className="absolute bottom-1/4 -left-1 sm:-left-2 w-3 h-3 sm:w-4 sm:h-4 md:w-6 md:h-6 bg-purple-400 rounded-full opacity-70"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.7, 1, 0.7]
                }}
                transition={{ duration: 1.8, repeat: Infinity, delay: 0.5 }}
              />
              
              {/* New floating elements - Mobile optimized sizes */}
              <motion.div 
                className="absolute top-1/4 right-1/4 w-2 h-2 sm:w-3 sm:h-3 bg-orange-400 rounded-full opacity-60"
                animate={{ 
                  y: [-5, 5, -5],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div 
                className="absolute bottom-1/3 right-1/3 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full opacity-80"
                animate={{ 
                  x: [-3, 3, -3],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 2.2, repeat: Infinity, delay: 0.8 }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-6 sm:bottom-7 lg:bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-2.5 sm:h-3 bg-white/60 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
