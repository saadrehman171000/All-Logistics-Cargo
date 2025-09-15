"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function QuoteForm() {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    serviceType: "",
    origin: "",
    destination: "",
    cargoType: "",
    weight: "",
    specialRequirements: ""
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSubmitting(true)
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (!res.ok) {
        const txt = await res.text()
        throw new Error(txt || "Failed to submit quote")
      }
      setSubmitted(true)
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error"
      setError(msg)
    } finally {
      setSubmitting(false)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
      {submitted ? (
        <div className="px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Thank you!</h2>
          <p className="text-slate-600">Your quote request has been received. We'll get back to you within 24 hours.</p>
          <div className="mt-6">
            <Button onClick={() => { setSubmitted(false); setFormData({ companyName: "", contactName: "", email: "", phone: "", serviceType: "", origin: "", destination: "", cargoType: "", weight: "", specialRequirements: "" }) }}>Submit another request</Button>
          </div>
        </div>
      ) : (
      <>
      {/* Form Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 px-8 py-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Request Your Quote</h2>
        <p className="text-slate-300">Fill out the form below and we'll get back to you quickly</p>
      </div>

      {/* Form Content */}
      <form onSubmit={handleSubmit} className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-slate-900">Company Information</h3>
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Company Name *
              </label>
              <Input
                required
                value={formData.companyName}
                onChange={(e) => handleInputChange("companyName", e.target.value)}
                placeholder="Enter company name"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Contact Person *
              </label>
              <Input
                required
                value={formData.contactName}
                onChange={(e) => handleInputChange("contactName", e.target.value)}
                placeholder="Full name"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address *
              </label>
              <Input
                required
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="your@email.com"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Phone Number
              </label>
              <Input
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+1 (555) 123-4567"
                className="w-full"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-slate-900">Service Details</h3>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Service Type *
              </label>
              <Select
                value={formData.serviceType}
                onValueChange={(value) => handleInputChange("serviceType", value)}
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a service type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="air-freight">Air Freight</SelectItem>
                  <SelectItem value="sea-freight">Sea Freight</SelectItem>
                  <SelectItem value="land-freight">Land Freight</SelectItem>
                  <SelectItem value="customs-clearance">Customs Clearance</SelectItem>
                  <SelectItem value="warehousing">Warehousing</SelectItem>
                  <SelectItem value="express-delivery">Express Delivery</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Origin *
              </label>
              <Input
                required
                value={formData.origin}
                onChange={(e) => handleInputChange("origin", e.target.value)}
                placeholder="City, Country"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Destination *
              </label>
              <Input
                required
                value={formData.destination}
                onChange={(e) => handleInputChange("destination", e.target.value)}
                placeholder="City, Country"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Cargo Type *
              </label>
              <Input
                required
                value={formData.cargoType}
                onChange={(e) => handleInputChange("cargoType", e.target.value)}
                placeholder="e.g., Electronics, Textiles"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Weight (kg) *
              </label>
              <Input
                required
                type="number"
                value={formData.weight}
                onChange={(e) => handleInputChange("weight", e.target.value)}
                placeholder="0.00"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Additional Information</h3>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Special Requirements
            </label>
            <Textarea
              value={formData.specialRequirements}
              onChange={(e) => handleInputChange("specialRequirements", e.target.value)}
              placeholder="Any special handling, packaging, or delivery requirements..."
              rows={3}
              className="w-full"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-10 text-center">
          <Button
            type="submit"
            size="lg"
            disabled={submitting}
            className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white px-12 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            {submitting ? "Submitting..." : "Submit Quote Request"}
          </Button>
          <p className="text-sm text-slate-500 mt-4">
            We'll respond within 24 hours with a detailed quote
          </p>
          {error && (
            <p className="text-sm text-red-600 mt-2">{error}</p>
          )}
        </div>
      </form>
      </>
      )}
    </div>
  )
}
