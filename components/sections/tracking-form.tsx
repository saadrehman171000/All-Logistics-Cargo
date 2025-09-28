"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Package, AlertCircle, Plane, Ship, Truck } from "lucide-react"
import { fetchShipment, convertShipmentToTimeline } from "@/lib/shipthis"

type ShipmentType = "air" | "sea" | "land"

interface TrackingFormProps {
  onTrackingResult?: (trackingNumber: string, shipmentType: ShipmentType, realData?: any) => void
}

export function TrackingForm({ onTrackingResult }: TrackingFormProps) {
  const [trackingNumber, setTrackingNumber] = useState("")
  const [shipmentType, setShipmentType] = useState<ShipmentType>("air")
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!trackingNumber.trim()) {
      setError("Please enter a tracking number")
      return
    }

    setError("")
    setIsSearching(true)

    // Use real API for all shipment types
    try {
      const result = await fetchShipment(shipmentType, trackingNumber.trim())
      setIsSearching(false)
      
      if (result.success && result.shipment) {
        const timelineData = convertShipmentToTimeline(result.shipment)
        if (onTrackingResult) {
          onTrackingResult(trackingNumber.trim(), shipmentType, timelineData)
        }
      } else {
        setError(result.error || "Shipment not found")
      }
    } catch (error) {
      setIsSearching(false)
      setError("Failed to fetch shipment data. Please try again.")
      console.error(`${shipmentType} shipment tracking error:`, error)
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">
            Enter Your Tracking Information
          </h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Enter your AWB number, reference number, or container number to get real-time updates on your shipment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Card className="border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300 max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <Package className="h-6 w-6 text-brand-teal" />
                <span>Track Your Shipment</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Shipment Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-brand-navy mb-3">
                    Shipment Type
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { type: "air" as ShipmentType, icon: Plane, label: "Air Freight", description: "Fast delivery" },
                      { type: "sea" as ShipmentType, icon: Ship, label: "Ocean Freight", description: "Cost effective" },
                      { type: "land" as ShipmentType, icon: Truck, label: "Land Transport", description: "Regional delivery" },
                    ].map(({ type, icon: Icon, label, description }) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setShipmentType(type)}
                        className={`p-4 border-2 rounded-lg transition-all duration-200 ${
                          shipmentType === type
                            ? "border-brand-teal bg-brand-teal/10 text-brand-teal"
                            : "border-brand-navy/20 hover:border-brand-teal/50 text-brand-navy/70"
                        }`}
                      >
                        <Icon className="h-6 w-6 mx-auto mb-2" />
                        <div className="text-sm font-semibold">{label}</div>
                        <div className="text-xs opacity-75">{description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="trackingNumber" className="block text-sm font-medium text-brand-navy mb-2">
                    Tracking Number / AWB / Reference Number
                  </label>
                  <input
                    type="text"
                    id="trackingNumber"
                    value={trackingNumber}
                    onChange={(e) => {
                      setTrackingNumber(e.target.value)
                      if (error) setError("")
                    }}
                    className={`w-full px-4 py-4 text-lg border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                      error ? "border-red-500" : "border-brand-navy/20"
                    }`}
                    placeholder={`Enter ${shipmentType} tracking number (e.g., ${
                      shipmentType === "air" ? "ALC123456789" : 
                      shipmentType === "sea" ? "MSKU123456789" : 
                      "TRK123456789"
                    })`}
                  />
                  {error && (
                    <p className="mt-2 text-sm text-red-600 flex items-center">
                      <AlertCircle size={16} className="mr-1" />
                      {error}
                    </p>
                  )}
                </div>

                <Button type="submit" variant="teal" size="lg" disabled={isSearching} className="w-full group">
                  {isSearching ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-5 w-5" />
                      Track Shipment
                    </>
                  )}
                </Button>

                <div className="text-center text-sm text-brand-navy/60">
                  <p>
                    Need help? Contact our support team at{" "}
                    <a href="tel:+15551234567" className="text-brand-teal hover:underline">
                      +1 (555) 123-4567
                    </a>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sample tracking numbers */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-brand-navy/60 text-sm mb-4">Try these sample tracking numbers:</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { type: "air" as ShipmentType, number: "AIR000001", label: "Air Freight" },
              { type: "sea" as ShipmentType, number: "SEA000001", label: "Ocean Freight" },
              { type: "land" as ShipmentType, number: "LTT000001", label: "Land Transport" },
            ].map((sample) => (
              <button
                key={sample.number}
                onClick={() => {
                  setTrackingNumber(sample.number)
                  setShipmentType(sample.type)
                }}
                className="p-3 bg-brand-offwhite text-brand-navy rounded-lg hover:bg-brand-teal hover:text-white transition-colors duration-200 text-sm"
              >
                <div className="font-semibold">{sample.label}</div>
                <div className="font-mono text-xs opacity-75">{sample.number}</div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
