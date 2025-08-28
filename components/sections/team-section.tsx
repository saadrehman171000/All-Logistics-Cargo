"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { Linkedin, Twitter, Mail } from "lucide-react"

const team = [
  {
    name: "Michael Kuhfal",
    role: "Founder",
    bio: "Building trust one shipment at a time since 1996. Michael founded ALC in 1996 with a vision of reliability and personalized service. His pioneering spirit built the strong foundation we continue to grow on today.",
    image: "/team-ceo-robert.png",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "michael@alllogisticscargo.com",
    },
  },
  {
    name: "Paul Bishal",
    role: "Vice President of Operations",
    bio: "Every detail matters when delivering across oceans. Paul oversees global operations, ensuring efficiency, reliability, and customer satisfaction across every shipment.",
    image: "/team-coo-sarah.png",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "paul@alllogisticscargo.com",
    },
  },
  {
    name: "Ahad Hassan",
    role: "Operations Manager",
    bio: "Precision and discipline keep the supply chain moving. Ahad manages scheduling, compliance, and execution, making sure every shipment is handled with care.",
    image: "/team-customs-michael.png",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "ahad@alllogisticscargo.com",
    },
  },
  {
    name: "Syed Warsi",
    role: "CEO & Chairman",
    bio: "Transforming freight forwarding into global growth opportunities. Syed leads ALC's evolution into a digital-first, market-expanding logistics platform that disrupts traditional freight forwarding.",
    image: "/team-tech-elena.png",
    socials: {
      linkedin: "#",
      twitter: "#",
      email: "syed@alllogisticscargo.com",
    },
  }
]

export function TeamSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-offwhite to-white" id="team">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">Meet the Leadership Team</h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Meet the leadership team driving All Logistics Cargo forward with nearly three decades of trust in global trade.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                hover
                className="group overflow-hidden border-2 border-transparent hover:border-brand-teal/30 transition-all duration-300"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.image || "/placeholder.svg?height=300&width=300"}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Social links - revealed on hover */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <a
                      href={member.socials.linkedin}
                      className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-brand-navy hover:bg-brand-teal hover:text-white transition-colors duration-200"
                      aria-label={`${member.name} LinkedIn`}
                    >
                      <Linkedin size={18} />
                    </a>
                    <a
                      href={member.socials.twitter}
                      className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-brand-navy hover:bg-brand-teal hover:text-white transition-colors duration-200"
                      aria-label={`${member.name} Twitter`}
                    >
                      <Twitter size={18} />
                    </a>
                    <a
                      href={`mailto:${member.socials.email}`}
                      className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-brand-navy hover:bg-brand-teal hover:text-white transition-colors duration-200"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail size={18} />
                    </a>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading text-xl font-bold text-brand-navy mb-1">{member.name}</h3>
                  <p className="text-brand-teal font-medium mb-3">{member.role}</p>
                  <p className="text-brand-navy/70 text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
