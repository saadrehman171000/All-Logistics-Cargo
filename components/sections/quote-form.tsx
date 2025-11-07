"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function QuoteForm() {
  const [formData, setFormData] = useState({
    // General Fields
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    pickupLocation: "",
    destination: "",
    commodity: "",
    truckingNeeded: "",
    hazardous: "",
    specialRequirements: "",
    specialRequirementsDetails: "", // New field for details
    volume: "",
    basePricing: "",
    numberOfContainersShipments: "",
    // Load Type
    loadType: "", // "FCL" or "LCL"
    // FCL Fields
    fclSizeAndNumber: "",
    fclWeight: "",
    // LCL Fields
    lclNumberOfPallets: "",
    lclWeightsDimensions: "",
    lclHsCode: "",
    lclNmfcCode: ""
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
            <Button onClick={() => { 
              setSubmitted(false); 
              setFormData({ 
                companyName: "", contactName: "", email: "", phone: "", pickupLocation: "", destination: "", commodity: "", 
                truckingNeeded: "", hazardous: "", specialRequirements: "", specialRequirementsDetails: "", volume: "", basePricing: "", 
                numberOfContainersShipments: "", loadType: "", fclSizeAndNumber: "", fclWeight: "", 
                lclNumberOfPallets: "", lclWeightsDimensions: "", lclHsCode: "", lclNmfcCode: "" 
              }) 
            }}>Submit another request</Button>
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
        {/* General Fields Section */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 pb-2 border-b-2 border-slate-200">General Fields</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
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
                Phone Number *
              </label>
              <Input
                required
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="+1 (555) 123-4567"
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
                Pickup Location *
              </label>
              <Input
                required
                value={formData.pickupLocation}
                onChange={(e) => handleInputChange("pickupLocation", e.target.value)}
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
                Commodity *
              </label>
              <Input
                required
                value={formData.commodity}
                onChange={(e) => handleInputChange("commodity", e.target.value)}
                placeholder="e.g., Electronics, Textiles"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Trucking Needed? *
              </label>
              <Select
                value={formData.truckingNeeded}
                onValueChange={(value) => handleInputChange("truckingNeeded", value)}
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Hazardous? *
              </label>
              <Select
                value={formData.hazardous}
                onValueChange={(value) => handleInputChange("hazardous", value)}
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Special Requirements? *
              </label>
              <Select
                value={formData.specialRequirements}
                onValueChange={(value) => handleInputChange("specialRequirements", value)}
                required
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="yes">Yes</SelectItem>
                  <SelectItem value="no">No</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Show textarea when special requirements is "yes" */}
            {formData.specialRequirements === "yes" && (
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Please describe your special requirements *
                </label>
                <Textarea
                  required
                  value={formData.specialRequirementsDetails}
                  onChange={(e) => handleInputChange("specialRequirementsDetails", e.target.value)}
                  placeholder="Describe your special handling, packaging, or delivery requirements..."
                  rows={4}
                  className="w-full"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Volume *
              </label>
              <Input
                required
                value={formData.volume}
                onChange={(e) => handleInputChange("volume", e.target.value)}
                placeholder="e.g., 100 CBM"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Pricing (Base Pricing)
              </label>
              <Input
                value={formData.basePricing}
                onChange={(e) => handleInputChange("basePricing", e.target.value)}
                placeholder="Enter base pricing"
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Number of Containers/Shipments *
              </label>
              <Input
                required
                type="number"
                value={formData.numberOfContainersShipments}
                onChange={(e) => handleInputChange("numberOfContainersShipments", e.target.value)}
                placeholder="e.g., 5"
                className="w-full"
              />
            </div>
          </div>
        </div>

        {/* Load Type Selection */}
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-slate-900 mb-6 pb-2 border-b-2 border-slate-200">Load Type</h3>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Select Load Type *
            </label>
            <Select
              value={formData.loadType}
              onValueChange={(value) => handleInputChange("loadType", value)}
              required
            >
              <SelectTrigger className="w-full max-w-md">
                <SelectValue placeholder="Select load type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FCL">FCL (Full Container Load)</SelectItem>
                <SelectItem value="LCL">LCL (Less Than Container Load)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* FCL Fields */}
        {formData.loadType === "FCL" && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-slate-900 mb-6 pb-2 border-b-2 border-teal-200 bg-teal-50 p-4 rounded-lg">
              FCL (Full Container Load) Fields
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Size and Number of Containers *
                </label>
                <Input
                  required
                  value={formData.fclSizeAndNumber}
                  onChange={(e) => handleInputChange("fclSizeAndNumber", e.target.value)}
                  placeholder="e.g., 2x 40ft, 1x 20ft"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Weight *
                </label>
                <Input
                  required
                  value={formData.fclWeight}
                  onChange={(e) => handleInputChange("fclWeight", e.target.value)}
                  placeholder="e.g., 25000 kg"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        )}

        {/* LCL Fields */}
        {formData.loadType === "LCL" && (
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-slate-900 mb-6 pb-2 border-b-2 border-cyan-200 bg-cyan-50 p-4 rounded-lg">
              LCL (Less Than Container Load) Fields
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Number of Pallets *
                </label>
                <Input
                  required
                  type="number"
                  value={formData.lclNumberOfPallets}
                  onChange={(e) => handleInputChange("lclNumberOfPallets", e.target.value)}
                  placeholder="e.g., 10"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Weights/Dimensions of Each Pallet *
                </label>
                <Input
                  required
                  value={formData.lclWeightsDimensions}
                  onChange={(e) => handleInputChange("lclWeightsDimensions", e.target.value)}
                  placeholder="e.g., 500kg, 120x100x150cm"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  HS Code or Schedule B Number *
                </label>
                <Input
                  required
                  value={formData.lclHsCode}
                  onChange={(e) => handleInputChange("lclHsCode", e.target.value)}
                  placeholder="e.g., 8471.30"
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  NMFC Code (if known)
                </label>
                <Input
                  value={formData.lclNmfcCode}
                  onChange={(e) => handleInputChange("lclNmfcCode", e.target.value)}
                  placeholder="e.g., 16030-4"
                  className="w-full"
                />
              </div>
            </div>
          </div>
        )}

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
