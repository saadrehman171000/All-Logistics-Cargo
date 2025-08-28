"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Image from "next/image"

interface WelcomePageProps {
  onEnter: () => void
}

export function WelcomePage({ onEnter }: WelcomePageProps) {
  const [isVisible, setIsVisible] = useState(true)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isHovering, setIsHovering] = useState(false)

  const backgroundImages = [
    "/images/image1.png",
    "/images/image2.png", 
    "/images/image3.png",
    "/images/image4.jpeg"
  ]

  // Auto-rotate background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [backgroundImages.length])

  const handleEnter = () => {
    setIsVisible(false)
    setTimeout(() => {
      onEnter()
    }, 800)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-50 bg-brand-charcoal overflow-hidden"
        >
          {/* Animated Background Images */}
          <div className="absolute inset-0">
            {backgroundImages.map((image, index) => (
              <motion.div
                key={image}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ 
                  opacity: index === currentImageIndex ? 1 : 0,
                  scale: index === currentImageIndex ? 1 : 1.1
                }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image
                  src={image}
                  alt="Logistics background"
                  fill
                  className="object-cover"
                  priority
                />
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-navy/80 via-brand-navy/60 to-brand-teal/40" />
              </motion.div>
            ))}
          </div>

          {/* Floating Animated Elements */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Floating circles */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute top-20 right-20 w-32 h-32 border-2 border-brand-teal/30 rounded-full"
            />
            <motion.div
              animate={{ 
                y: [0, 15, 0],
                rotate: [360, 0]
              }}
              transition={{ 
                duration: 12, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 2
              }}
              className="absolute bottom-32 left-16 w-24 h-24 border-2 border-brand-aqua/30 rounded-full"
            />
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                x: [0, 10, 0]
              }}
              transition={{ 
                duration: 10, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 4
              }}
              className="absolute top-1/2 right-1/3 w-16 h-16 border border-brand-teal/20 rounded-full"
            />
          </div>

          {/* Main Content */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
            {/* Company Logo */}
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="mb-8"
            >
              <div className="relative">
                {/* Subtle semi-transparent background for better contrast */}
                <div className="absolute inset-0 bg-black/30 rounded-2xl blur-sm -m-4" />
                <div className="relative bg-black/20 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                  <Image
                    src="/logo.png"
                    alt="ALC - All Logistics Cargo"
                    width={400}
                    height={150}
                    className="h-24 md:h-32 w-auto drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] filter-brightness-110"
                    priority
                  />
                </div>
              </div>
            </motion.div>

            {/* Welcome Message */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mb-8 max-w-4xl"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                <span className="block">Welcome to</span>
                <span className="bg-gradient-to-r from-brand-teal via-brand-aqua to-brand-teal bg-clip-text text-transparent">
                  ALC
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
                Where logistics meets innovation. Discover seamless cargo solutions that move your business forward.
              </p>
            </motion.div>

            {/* Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="mb-12"
            >
              <Button
                variant="teal"
                size="xl"
                onClick={handleEnter}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                className="group relative overflow-hidden px-8 py-4 text-lg font-semibold rounded-xl shadow-2xl hover:shadow-brand-teal/50 transform hover:scale-105 transition-all duration-300"
              >
                <motion.div
                  animate={{ 
                    scale: isHovering ? 1.1 : 1,
                    rotate: isHovering ? 5 : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex items-center gap-3"
                >
                  <Sparkles className="h-5 w-5" />
                  <span>Get Started</span>
                  <motion.div
                    animate={{ x: isHovering ? 5 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ArrowRight className="h-5 w-5" />
                  </motion.div>
                </motion.div>
                
                {/* Button glow effect */}
                <motion.div
                  animate={{ 
                    opacity: isHovering ? 1 : 0,
                    scale: isHovering ? 1.2 : 0.8
                  }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0 bg-gradient-to-r from-brand-teal/20 to-brand-aqua/20 rounded-xl blur-xl"
                />
              </Button>
            </motion.div>

            {/* Subtle hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="text-white/60 text-sm mb-8"
            >
              Experience the future of logistics
            </motion.div>

            {/* Skip Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.3 }}
            >
              <button
                onClick={handleEnter}
                className="text-white/60 hover:text-white/90 transition-colors duration-300 text-sm underline underline-offset-4 hover:underline-offset-2"
              >
                Skip welcome • Go directly to site
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
