"use client"

import { motion } from "motion/react"
import { Card, CardContent } from "@/components/ui/card"
import { MapPin, Phone, Mail, Clock, Globe, Users } from "lucide-react"

export function ContactInfo() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-brand-offwhite to-white">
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
            <CardContent className="p-6 sm:p-8">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-brand-navy mb-4 sm:mb-6">Contact Information</h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-brand-teal flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-navy">Headquarters</h3>
                    <p className="text-brand-navy/70">
                      2320 North Alameda Street
                      <br />
                      Compton, CA 90222
                      <br />
                      United States
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-brand-teal flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-brand-navy">Phone</h3>
                    <p className="text-brand-navy/70">(310) 609-0144</p>
                    <p className="text-brand-navy/70">(732) 773-0800</p>
                    <p className="text-brand-navy/70">Fax: (310) 609-0147</p>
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
                      Monday - Friday: 8:00 AM - 5:00 PM PST
                      <br />
                      Online Services: 24/7 Available
                      <br />
                      Emergency Support Available
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Map */}
          <Card className="border-2 border-brand-navy/10 overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-48 sm:h-64">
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <Card className="border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300">
                              <CardContent className="p-4 sm:p-6 text-center">
                  <Globe className="h-10 w-10 sm:h-12 sm:w-12 text-brand-teal mx-auto mb-3 sm:mb-4" />
                  <h3 className="font-heading font-bold text-brand-navy mb-2 text-sm sm:text-base">Export Trading Advantage</h3>
                  <p className="text-brand-navy/70 text-xs sm:text-sm">
                    We don't just ship cargo—we help businesses enter new markets and expand globally.
                  </p>
                </CardContent>
            </Card>
            <Card className="border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300">
                              <CardContent className="p-4 sm:p-6 text-center">
                  <Users className="h-10 w-10 sm:h-12 sm:w-12 text-brand-teal mx-auto mb-3 sm:mb-4" />
                  <h3 className="font-heading font-bold text-brand-navy mb-2 text-sm sm:text-base">25+ Years Experience</h3>
                  <p className="text-brand-navy/70 text-xs sm:text-sm">
                    Nearly three decades of trust in global trade and logistics excellence.
                  </p>
                </CardContent>
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
