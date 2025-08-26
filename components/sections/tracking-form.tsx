"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, Package, AlertCircle } from "lucide-react"

export function TrackingForm() {
  const [trackingNumber, setTrackingNumber] = useState("")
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

    // Simulate search delay
    setTimeout(() => {
      setIsSearching(false)
      // For Phase 1, we'll show a message that this will be implemented in Phase 3
      alert(
        "Tracking functionality will be implemented in Phase 3. For now, please see the sample tracking timeline below.",
      )
    }, 2000)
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
                    placeholder="Enter tracking number (e.g., ALC123456789)"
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
          <div className="flex flex-wrap justify-center gap-4">
            {["ALC123456789", "REF987654321", "CTN456789123"].map((sample) => (
              <button
                key={sample}
                onClick={() => setTrackingNumber(sample)}
                className="px-4 py-2 bg-brand-offwhite text-brand-navy rounded-lg hover:bg-brand-teal hover:text-white transition-colors duration-200 text-sm font-mono"
              >
                {sample}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
