"use client"

import { motion } from "motion/react"
import { 
  Globe, 
  Plane, 
  Ship, 
  Truck, 
  MapPin, 
  TrendingUp,
  Zap,
  ArrowRight,
  Star
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { WorldMap } from "@/components/ui/world-map"
import Link from "next/link"

const globalStats = [
  {
    icon: Plane,
    number: "500+",
    label: "Air Routes",
    description: "Global air freight connections"
  },
  {
    icon: Ship,
    number: "200+",
    label: "Sea Ports",
    description: "Maritime shipping networks"
  },
  {
    icon: Truck,
    number: "1000+",
    label: "Ground Routes",
    description: "Overland transportation"
  },
  {
    icon: MapPin,
    number: "150+",
    label: "Countries",
    description: "Worldwide coverage"
  }
]

const innovationFeatures = [
  {
    icon: Zap,
    title: "AI-Powered Optimization",
    description: "Machine learning algorithms optimize routes, reduce costs, and predict delays in real-time",
    highlight: "Smart Logistics"
  },
  {
    icon: TrendingUp,
    title: "Predictive Analytics",
    description: "Advanced data analysis provides insights for better decision-making and risk management",
    highlight: "Data-Driven"
  },
  {
    icon: Star,
    title: "Blockchain Security",
    description: "Immutable tracking and secure documentation for all shipments and transactions",
    highlight: "100% Secure"
  }
]

const globalConnections = [
  {
    start: { lat: 40.7128, lng: -74.0060, label: "New York" },
    end: { lat: 51.5074, lng: -0.1278, label: "London" }
  },
  {
    start: { lat: 40.7128, lng: -74.0060, label: "New York" },
    end: { lat: 35.6762, lng: 139.6503, label: "Tokyo" }
  },
  {
    start: { lat: 40.7128, lng: -74.0060, label: "New York" },
    end: { lat: -33.8688, lng: 151.2093, label: "Sydney" }
  },
  {
    start: { lat: 40.7128, lng: -74.0060, label: "New York" },
    end: { lat: 22.3193, lng: 114.1694, label: "Hong Kong" }
  },
  {
    start: { lat: 40.7128, lng: -74.0060, label: "New York" },
    end: { lat: 19.0760, lng: 72.8777, label: "Mumbai" }
  }
]

export function GlobalReach() {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Floating geometric shapes */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-32 h-32 border border-teal-500/20 rounded-full"
        />
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-40 right-32 w-24 h-24 border border-cyan-500/20 rounded-full"
        />
        <motion.div
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-32 left-1/4 w-20 h-20 border border-teal-400/20 rounded-full"
        />
        
        {/* Gradient orbs */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-teal-500/10 to-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-teal-500/5 to-transparent rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-400 rounded-full text-sm font-medium mb-6 border border-teal-500/30 backdrop-blur-sm"
          >
            <Globe className="h-5 w-5" />
            Global Reach & Innovation
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Connecting the World
            <br />
            <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
              Through Innovation
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-lg text-slate-300 max-w-4xl mx-auto leading-relaxed"
          >
            From the bustling ports of Asia to the modern logistics hubs of Europe and the Americas, 
            ALC's innovative technology and global network ensure seamless operations across every continent.
          </motion.p>
        </motion.div>

        {/* Interactive World Map */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mb-32"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Global Network
            </h3>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Interactive visualization of ALC's worldwide connections and strategic partnerships
            </p>
          </div>
          
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
            
            {/* World Map */}
            <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <WorldMap 
                dots={globalConnections}
                lineColor="#1db5b0"
              />
              
              {/* Map overlay info */}
              <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-3 text-white text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-teal-400 rounded-full animate-pulse"></div>
                  <span>Live Connections</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Global Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32"
        >
          {globalStats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                className="group text-center"
              >
                <div className="relative">
                  {/* Glowing background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-500/20 to-cyan-500/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
                  
                  {/* Content card */}
                  <div className="relative bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-teal-500/30 transition-all duration-500 hover:bg-white/10">
                    {/* Icon */}
                    <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    
                    {/* Stats */}
                    <div className="text-4xl md:text-5xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-lg font-semibold text-teal-400 mb-2">
                      {stat.label}
                    </div>
                    <div className="text-slate-300 text-sm">
                      {stat.description}
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Innovation Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Cutting-Edge Technology
            </h3>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              We leverage the latest innovations to deliver exceptional logistics solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {innovationFeatures.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="group"
                >
                  <div className="relative">
                    {/* Hover effect background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-cyan-500/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    
                    {/* Content */}
                    <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-teal-500/30 transition-all duration-500 hover:bg-white/10">
                      {/* Icon */}
                      <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      
                      {/* Content */}
                      <h4 className="text-xl font-bold text-white mb-3 group-hover:text-teal-400 transition-colors duration-300">
                        {feature.title}
                      </h4>
                      <p className="text-slate-300 mb-4 leading-relaxed">
                        {feature.description}
                      </p>
                      
                      {/* Highlight */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/20 text-teal-400 rounded-full text-sm font-medium border border-teal-500/30">
                        {feature.highlight}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="relative">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-3xl blur-2xl" />
            
            {/* Content */}
            <div className="relative bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/20">
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Go Global?
              </h3>
              <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                Join the companies already leveraging ALC's global network and innovative technology 
                to expand their international reach.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <Button 
                  variant="teal" 
                  size="lg" 
                  asChild 
                  className="group bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border-0"
                >
                  <Link href="/quote" className="flex items-center gap-3 whitespace-nowrap">
                    <span>Start Global Expansion</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  asChild 
                  className="border-2 border-white/40 text-white hover:bg-white hover:text-slate-900 font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Link href="/services">View Network Map</Link>
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
