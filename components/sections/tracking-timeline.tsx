"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock, MapPin, Package, Plane, Truck, Warehouse, FileCheck, Ship, Anchor, Container } from "lucide-react"

type ShipmentType = "air" | "sea" | "land"

// This function is no longer needed as we use real API data

interface TrackingTimelineProps {
  shipmentType?: ShipmentType
  trackingNumber?: string
  realData?: any
}

export function TrackingTimeline({ shipmentType = "air", trackingNumber, realData }: TrackingTimelineProps) {
  // Only show timeline if we have real data
  if (!realData) {
    return (
      <section className="py-20 bg-gradient-to-br from-brand-offwhite to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">
              Enter a tracking number to view shipment details
            </h2>
            <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
              Use the form above to track your {shipmentType} shipment with real-time updates.
            </p>
          </motion.div>
        </div>
      </section>
    )
  }

  // Use real data to build tracking information
  const trackingData = {
    trackingNumber: realData.trackingNumber,
    status: realData.status,
    estimatedDelivery: "TBD",
    origin: typeof realData.origin === 'object' && realData.origin !== null 
      ? (realData.origin.name || realData.origin.address || "Origin Location")
      : realData.origin || "Origin Location",
    destination: typeof realData.destination === 'object' && realData.destination !== null
      ? (realData.destination.name || realData.destination.address || "Destination Location") 
      : realData.destination || "Destination Location",
    service: shipmentType === "air" ? "Air Freight Express" : 
             shipmentType === "sea" ? "Ocean Freight" : 
             "Ground Transportation",
    weight: "TBD",
    customerName: realData.customerName,
    shipmentName: realData.shipmentName,
    timeline: [
      {
        id: 1,
        status: "Order Received",
        description: realData.description || "Shipment order received and processed",
        location: typeof realData.origin === 'object' && realData.origin !== null 
          ? (realData.origin.name || realData.origin.address || "Origin Location")
          : realData.origin || "Origin Location",
        timestamp: "2024-01-20 09:00 AM",
        icon: FileCheck,
        completed: realData.currentStage >= 1,
        current: realData.currentStage === 1 && realData.isCurrent,
      },
      {
        id: 2,
        status: "Confirmed",
        description: "Shipment confirmed and scheduled",
        location: typeof realData.origin === 'object' && realData.origin !== null 
          ? (realData.origin.name || realData.origin.address || "Origin Location")
          : realData.origin || "Origin Location",
        timestamp: realData.currentStage >= 2 ? "2024-01-20 11:30 AM" : "Pending",
        icon: CheckCircle,
        completed: realData.currentStage >= 2,
        current: realData.currentStage === 2 && realData.isCurrent,
      },
      {
        id: 3,
        status: "In Transit",
        description: `${shipmentType === "air" ? "Flight" : shipmentType === "sea" ? "Vessel" : "Vehicle"} is in transit`,
        location: "En route",
        timestamp: realData.currentStage >= 3 ? "2024-01-21 08:00 AM" : "Pending",
        icon: shipmentType === "air" ? Plane : shipmentType === "sea" ? Ship : Truck,
        completed: realData.currentStage >= 3,
        current: realData.currentStage === 3 && realData.isCurrent,
      },
      {
        id: 4,
        status: "Delivered",
        description: "Cargo delivered successfully",
        location: typeof realData.destination === 'object' && realData.destination !== null
          ? (realData.destination.name || realData.destination.address || "Destination Location") 
          : realData.destination || "Destination Location",
        timestamp: realData.currentStage >= 4 ? "2024-01-22 02:00 PM" : "Expected",
        icon: Package,
        completed: realData.currentStage >= 4,
        current: realData.currentStage === 4 && realData.isCurrent,
      },
    ],
  }
  
  const timeline = trackingData.timeline
  const service = trackingData.service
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
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            {shipmentType === "air" ? "Air Freight" : shipmentType === "sea" ? "Ocean Freight" : "Ground Transportation"} Tracking Timeline
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Real-time tracking details for {trackingData.trackingNumber}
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
                  {shipmentType === "air" ? (
                    <Plane className="h-5 w-5 text-brand-teal" />
                  ) : shipmentType === "sea" ? (
                    <Ship className="h-5 w-5 text-brand-teal" />
                  ) : (
                    <Truck className="h-5 w-5 text-brand-teal" />
                  )}
                  <span>Shipment Details</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-brand-navy/60">Tracking Number</p>
                  <p className="font-mono font-semibold text-brand-navy">{trackingData.trackingNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Status</p>
                  <p className="font-semibold text-brand-teal">{trackingData.status}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Service</p>
                  <p className="font-semibold text-brand-navy">{service}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Customer</p>
                  <p className="font-semibold text-brand-navy">{trackingData.customerName}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Origin</p>
                  <p className="font-semibold text-brand-navy">{trackingData.origin}</p>
                </div>
                <div>
                  <p className="text-sm text-brand-navy/60">Destination</p>
                  <p className="font-semibold text-brand-navy">{trackingData.destination}</p>
                </div>
                <div className="pt-4 border-t border-brand-navy/10">
                  <p className="text-sm text-brand-navy/60">Shipment Description</p>
                  <p className="font-semibold text-brand-teal text-lg">{trackingData.shipmentName}</p>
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
                    {timeline.map((event: any, index: number) => {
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

      </div>
    </section>
  )
}
