"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Globe, Users } from "lucide-react"

export function ContactInfo() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-offwhite to-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Contact Information */}
          <Card className="border-2 border-brand-navy/10">
            <CardContent className="p-8">
              <h2 className="font-heading text-2xl font-bold text-brand-navy mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-brand-teal flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-navy">Headquarters</h3>
                    <p className="text-brand-navy/70">
                      123 Logistics Avenue
                      <br />
                      Compton, CA 90220
                      <br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-brand-teal flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-navy">Phone</h3>
                    <p className="text-brand-navy/70">+1 (555) 123-4567</p>
                    <p className="text-brand-navy/70">Toll Free: 1-800-ALC-SHIP</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-brand-teal flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-navy">Email</h3>
                    <p className="text-brand-navy/70">info@alllogisticscargo.com</p>
                    <p className="text-brand-navy/70">quotes@alllogisticscargo.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="h-6 w-6 text-brand-teal flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-navy">Business Hours</h3>
                    <p className="text-brand-navy/70">
                      Monday - Friday: 8:00 AM - 6:00 PM PST
                      <br />
                      Saturday: 9:00 AM - 2:00 PM PST
                      <br />
                      24/7 Emergency Support Available
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map */}
          <Card className="border-2 border-brand-navy/10 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.2847!2d-118.2437!3d33.8958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2ca5b5b5b5b5b%3A0x5b5b5b5b5b5b5b5b!2sCompton%2C%20CA!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ALC Location Map"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/20 to-transparent pointer-events-none" />
              </div>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Globe className="h-12 w-12 text-brand-teal mx-auto mb-4" />
                <h3 className="font-heading font-bold text-brand-navy mb-2">Global Network</h3>
                <p className="text-brand-navy/70 text-sm">
                  Serving 150+ countries worldwide with reliable logistics solutions.
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-brand-teal mx-auto mb-4" />
                <h3 className="font-heading font-bold text-brand-navy mb-2">Expert Team</h3>
                <p className="text-brand-navy/70 text-sm">
                  Experienced professionals ready to handle your logistics challenges.
                </p>
              </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
