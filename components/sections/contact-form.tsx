"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Send, AlertCircle } from "lucide-react"

interface FormData {
  name: string
  email: string
  phone: string
  company: string
  origin: string
  destination: string
  cargoType: string
  weight: string
  message: string
}

interface FormErrors {
  [key: string]: string
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    origin: "",
    destination: "",
    cargoType: "",
    weight: "",
    message: "",
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid"
    }
    if (!formData.phone.trim()) newErrors.phone = "Phone is required"
    if (!formData.company.trim()) newErrors.company = "Company is required"
    if (!formData.origin.trim()) newErrors.origin = "Origin is required"
    if (!formData.destination.trim()) newErrors.destination = "Destination is required"
    if (!formData.cargoType.trim()) newErrors.cargoType = "Cargo type is required"
    if (!formData.message.trim()) newErrors.message = "Message is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSubmitted(true)
      } else {
        throw new Error("Failed to submit form")
      }
    } catch (error) {
      console.error("Form submission error:", error)
      setErrors({ submit: "Failed to submit form. Please try again." })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  if (isSubmitted) {
    return (
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Card className="border-2 border-green-200 bg-green-50">
              <CardContent className="p-12">
                <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-6" />
                <h2 className="font-heading text-2xl font-bold text-brand-navy mb-4">Thank You!</h2>
                <p className="text-brand-navy/70 mb-6">
                  Your message has been received. Our team will review your inquiry and get back to you within 24 hours.
                </p>
                <Button
                  variant="teal"
                  onClick={() => {
                    setIsSubmitted(false)
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      origin: "",
                      destination: "",
                      cargoType: "",
                      weight: "",
                      message: "",
                    })
                  }}
                >
                  Send Another Message
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="border-2 border-brand-navy/10 hover:border-brand-teal/30 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl sm:text-2xl text-center">Ready to Expand Globally?</CardTitle>
              <p className="text-brand-navy/70 text-center text-sm sm:text-base">
                Tell us about your business and logistics needs. We'll create a customized solution to help you enter new markets and optimize your supply chain.
              </p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-brand-navy mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                        errors.name ? "border-red-500" : "border-brand-navy/20"
                      }`}
                      placeholder="John Doe"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-brand-navy mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                        errors.email ? "border-red-500" : "border-brand-navy/20"
                      }`}
                      placeholder="john@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-brand-navy mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                        errors.phone ? "border-red-500" : "border-brand-navy/20"
                      }`}
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-brand-navy mb-2">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                        errors.company ? "border-red-500" : "border-brand-navy/20"
                      }`}
                      placeholder="Your Company Inc."
                    />
                    {errors.company && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle size={16} className="mr-1" />
                        {errors.company}
                      </p>
                    )}
                  </div>
                </div>

                {/* Business & Logistics Information */}
                <div className="border-t border-brand-navy/10 pt-6">
                  <h3 className="font-heading font-semibold text-brand-navy mb-4">Business & Logistics Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="origin" className="block text-sm font-medium text-brand-navy mb-2">
                        Origin *
                      </label>
                      <input
                        type="text"
                        id="origin"
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                          errors.origin ? "border-red-500" : "border-brand-navy/20"
                        }`}
                        placeholder="Los Angeles, CA"
                      />
                      {errors.origin && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle size={16} className="mr-1" />
                          {errors.origin}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="destination" className="block text-sm font-medium text-brand-navy mb-2">
                        Destination *
                      </label>
                      <input
                        type="text"
                        id="destination"
                        name="destination"
                        value={formData.destination}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                          errors.destination ? "border-red-500" : "border-brand-navy/20"
                        }`}
                        placeholder="New York, NY"
                      />
                      {errors.destination && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle size={16} className="mr-1" />
                          {errors.destination}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div>
                      <label htmlFor="cargoType" className="block text-sm font-medium text-brand-navy mb-2">
                        Cargo Type *
                      </label>
                      <select
                        id="cargoType"
                        name="cargoType"
                        value={formData.cargoType}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 ${
                          errors.cargoType ? "border-red-500" : "border-brand-navy/20"
                        }`}
                      >
                        <option value="">Select your industry</option>
                        <option value="exporters">Exporters & Manufacturers</option>
                        <option value="small-business">Small & Mid-Sized Businesses</option>
                        <option value="freight-forwarders">Freight Forwarders</option>
                        <option value="ecommerce">E-Commerce Sellers</option>
                        <option value="trade-shows">Trade Show Exhibitors</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.cargoType && (
                        <p className="mt-1 text-sm text-red-600 flex items-center">
                          <AlertCircle size={16} className="mr-1" />
                          {errors.cargoType}
                        </p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="weight" className="block text-sm font-medium text-brand-navy mb-2">
                        Business Size
                      </label>
                      <select
                        id="weight"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-brand-navy/20 rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Select business size</option>
                        <option value="startup">Startup (1-10 employees)</option>
                        <option value="small">Small (11-50 employees)</option>
                        <option value="medium">Medium (51-200 employees)</option>
                        <option value="large">Large (200+ employees)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-brand-navy mb-2">
                    Additional Information *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-teal focus:border-transparent transition-all duration-200 resize-none ${
                      errors.message ? "border-red-500" : "border-brand-navy/20"
                    }`}
                    placeholder="Tell us about your business goals, target markets, logistics challenges, or any specific requirements for global expansion..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 flex items-center">
                      <AlertCircle size={16} className="mr-1" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <Button type="submit" variant="teal" size="lg" disabled={isSubmitting} className="w-full group">
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Send Message
                    </>
                  )}
                </Button>

                {errors.submit && (
                  <p className="text-sm text-red-600 text-center flex items-center justify-center">
                    <AlertCircle size={16} className="mr-1" />
                    {errors.submit}
                  </p>
                )}
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
