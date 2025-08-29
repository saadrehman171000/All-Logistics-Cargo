"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Ship, 
  Plane, 
  Train, 
  Truck, 
  DollarSign, 
  Shield, 
  Eye, 
  Globe, 
  Clock, 
  Leaf, 
  Users,
  Zap,
  Target,
  TrendingUp
} from "lucide-react"

const challenges = [
  {
    icon: Ship,
    title: "Simplify Supply Chains",
    description: "Ocean, air, rail, and trucking integrated into one solution.",
    color: "from-brand-teal to-brand-aqua"
  },
  {
    icon: DollarSign,
    title: "Protect Margins",
    description: "Competitive rates, price locks (45 days FCL, 14 days LCL), and shipment audits.",
    color: "from-brand-teal to-brand-aqua"
  },
  {
    icon: Shield,
    title: "Compliance Made Easy",
    description: "Automated customs clearance and expert brokerage.",
    color: "from-purple-500 to-pink-500"
  },
  {
    icon: Eye,
    title: "Visibility & Control",
    description: "Real-time tracking and quotes with ALC TradeHub.",
    color: "from-orange-500 to-red-500"
  },
  {
    icon: Globe,
    title: "Global Expansion",
    description: "Export trading support that connects you with buyers worldwide.",
    color: "from-yellow-500 to-orange-500"
  }
]

const benefits = [
  {
    icon: Target,
    title: "Faster Market Entry",
    description: "Tools and partnerships that make expansion easier.",
    color: "from-indigo-500 to-purple-500"
  },
  {
    icon: Clock,
    title: "Reduced Downtime",
    description: "Predictive intelligence minimizes shipping delays.",
    color: "from-teal-500 to-cyan-500"
  },
  {
    icon: DollarSign,
    title: "Cost Efficiency",
    description: "Flexible credit lines and optimized routing.",
    color: "from-green-500 to-emerald-500"
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description: "Eco-friendly options with measurable CO₂ savings.",
    color: "from-lime-500 to-green-500"
  },
  {
    icon: Users,
    title: "24/7 Support",
    description: "Always-on tools and global service team.",
    color: "from-brand-teal to-brand-aqua"
  }
]

export function LogisticsChallenges() {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-slate-50 to-white relative overflow-hidden">
      {/* Simple background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-600 rounded-full text-sm font-medium mb-4"
          >
            <Zap className="h-4 w-4" />
            Since 1996
          </motion.div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
            Solving Your <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Logistics Challenges</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-4xl mx-auto px-2 leading-relaxed">
            Since 1996, All Logistics Cargo (ALC) has been solving supply chain pain points for businesses worldwide.
          </p>
        </motion.div>

        {/* Challenges Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon
              return (
                <motion.div
                  key={challenge.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200 h-full">
                    <CardContent className="p-6 text-center h-full flex flex-col">
                      <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${challenge.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      
                      <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                        {challenge.title}
                      </h3>
                      <p className="text-slate-600 leading-relaxed text-sm flex-grow">
                        {challenge.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Key Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-slate-900 mb-6">
            Key <span className="text-teal-600">Benefits</span>
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-200 hover:border-teal-200 h-full">
                  <CardContent className="p-6 text-center h-full flex flex-col">
                    <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${benefit.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <h3 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm flex-grow">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
