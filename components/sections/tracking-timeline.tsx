"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock, MapPin, Package, Plane, Truck, Warehouse, FileCheck } from "lucide-react"

const sampleTracking = {
  trackingNumber: "ALC123456789",
  status: "In Transit",
  estimatedDelivery: "January 28, 2024",
  origin: "Los Angeles, CA",
  destination: "New York, NY",
  service: "Air Freight Express",
  weight: "125 lbs",
  timeline: [
    {
      id: 1,
      status: "Order Received",
      description: "Shipment details received and processed",
      location: "Los Angeles, CA",
      timestamp: "2024-01-20 09:15 AM PST",
      icon: FileCheck,
      completed: true,
    },
    {
      id: 2,
      status: "Picked Up",
      description: "Package collected from shipper",
      location: "Los Angeles, CA",
      timestamp: "2024-01-20 02:30 PM PST",
      icon: Truck,
      completed: true,
    },
    {
      id: 3,
      status: "At Origin Facility",
      description: "Arrived at ALC Los Angeles facility",
      location: "Los Angeles, CA",
      timestamp: "2024-01-20 04:45 PM PST",
      icon: Warehouse,
      completed: true,
    },
    {
      id: 4,
      status: "Customs Clearance",
      description: "Export customs clearance completed",
      location: "Los Angeles, CA",
      timestamp: "2024-01-21 08:20 AM PST",
      icon: FileCheck,
      completed: true,
    },
    {
      id: 5,
      status: "In Transit",
      description: "Departed on flight AA1234 to New York",
      location: "Los Angeles, CA → New York, NY",
      timestamp: "2024-01-21 11:30 AM PST",
      icon: Plane,
      completed: true,
      current: true,
    },
    {
      id: 6,
      status: "Arrived at Destination",
      description: "Arrived at JFK Airport",
      location: "New York, NY",
      timestamp: "Expected: 2024-01-21 07:45 PM EST",
      icon: MapPin,
      completed: false,
    },
    {
      id: 7,
      status: "Out for Delivery",
      description: "Package loaded for final delivery",
      location: "New York, NY",
      timestamp: "Expected: 2024-01-22 09:00 AM EST",
      icon: Truck,
      completed: false,
    },
    {
      id: 8,
      status: "Delivered",
      description: "Package delivered to recipient",
      location: "New York, NY",
      timestamp: "Expected: 2024-01-22 02:00 PM EST",
      icon: Package,
      completed: false,
    },
  ],
}

export function TrackingTimeline() {
  return (
    <section className="py-20 bg-gradient-to-br from-brand-offwhite to-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">Sample Tracking Timeline</h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Here's an example of how your shipment tracking will look once the system is fully implemented.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipment Summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Card className="border-2 border-brand-navy/10 sticky top-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5 text-brand-teal" />
                  <span>Shipment Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-brand-navy/60">Tracking Number</p>
                  <p className="font-mono font-semibold text-brand-navy">{sampleTracking.trackingNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Status</p>
                  <p className="font-semibold text-brand-teal">{sampleTracking.status}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Service</p>
                  <p className="font-semibold text-brand-navy">{sampleTracking.service}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Weight</p>
                  <p className="font-semibold text-brand-navy">{sampleTracking.weight}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Origin</p>
                  <p className="font-semibold text-brand-navy">{sampleTracking.origin}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Destination</p>
                  <p className="font-semibold text-brand-navy">{sampleTracking.destination}</p>
                </div>
                <div className="pt-4 border-t border-brand-navy/10">
                  <p className="text-sm text-brand-navy/60">Estimated Delivery</p>
                  <p className="font-semibold text-brand-teal text-lg">{sampleTracking.estimatedDelivery}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <Card className="border-2 border-brand-navy/10">
              <CardHeader>
                <CardTitle>Tracking Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Timeline line */}
                  <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-brand-navy/20" />

                  <div className="space-y-8">
                    {sampleTracking.timeline.map((event, index) => {
                      const Icon = event.icon
                      return (
                        <motion.div
                          key={event.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="relative flex items-start space-x-4"
                        >
                          {/* Timeline dot */}
                          <div
                            className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center ${
                              event.completed
                                ? event.current
                                  ? "bg-gradient-to-br from-brand-teal to-brand-aqua animate-pulse"
                                  : "bg-gradient-to-br from-brand-navy to-brand-deep"
                                : "bg-brand-navy/20"
                            }`}
                          >
                            {event.completed ? (
                              event.current ? (
                                <Icon className="h-8 w-8 text-white" />
                              ) : (
                                <CheckCircle className="h-8 w-8 text-brand-teal" />
                              )
                            ) : (
                              <Clock className="h-8 w-8 text-brand-navy/40" />
                            )}
                          </div>

                          {/* Event details */}
                          <div className="flex-1 min-w-0">
                            <div
                              className={`p-6 rounded-xl border-2 ${
                                event.current
                                  ? "border-brand-teal bg-brand-teal/5"
                                  : event.completed
                                    ? "border-brand-navy/20 bg-white"
                                    : "border-brand-navy/10 bg-brand-navy/5"
                              }`}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <h3
                                  className={`font-heading font-bold ${
                                    event.current
                                      ? "text-brand-teal"
                                      : event.completed
                                        ? "text-brand-navy"
                                        : "text-brand-navy/60"
                                  }`}
                                >
                                  {event.status}
                                  {event.current && (
                                    <span className="ml-2 px-2 py-1 bg-brand-teal text-white text-xs rounded-full">
                                      Current
                                    </span>
                                  )}
                                </h3>
                              </div>
                              <p className={`mb-2 ${event.completed ? "text-brand-navy/80" : "text-brand-navy/60"}`}>
                                {event.description}
                              </p>
                              <div className="flex items-center space-x-4 text-sm">
                                <div className="flex items-center space-x-1">
                                  <MapPin size={14} className="text-brand-teal" />
                                  <span className={event.completed ? "text-brand-navy/70" : "text-brand-navy/50"}>
                                    {event.location}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-1">
                                  <Clock size={14} className="text-brand-teal" />
                                  <span className={event.completed ? "text-brand-navy/70" : "text-brand-navy/50"}>
                                    {event.timestamp}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Note about Phase 3 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <Card className="border-2 border-brand-teal/30 bg-brand-teal/5">
            <CardContent className="p-8 text-center">
              <h3 className="font-heading text-xl font-bold text-brand-navy mb-4">Coming in Phase 3</h3>
              <p className="text-brand-navy/70 leading-relaxed">
                Real-time tracking functionality will be implemented in Phase 3, including live updates, SMS/email
                notifications, and integration with carrier tracking systems. The interface above demonstrates the user
                experience that will be available.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
