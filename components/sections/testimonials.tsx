"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "Global Manufacturing Inc.",
    role: "Supply Chain Director",
    content:
      "ALC has been our trusted logistics partner for over 5 years. Their attention to detail and commitment to on-time delivery has been exceptional. They've helped us streamline our global supply chain operations significantly.",
    rating: 5,
    image: "/professional-woman-headshot.png",
  },
  {
    id: 2,
    name: "Michael Chen",
    company: "TechStart Solutions",
    role: "Operations Manager",
    content:
      "The team at ALC goes above and beyond. When we had an urgent shipment that needed to reach our client in 24 hours, they made it happen. Their air freight service is unmatched in terms of speed and reliability.",
    rating: 5,
    image: "/professional-asian-man-headshot.png",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    company: "Fashion Forward Ltd.",
    role: "Logistics Coordinator",
    content:
      "Working with ALC has transformed our international shipping process. Their customs clearance expertise saved us countless hours and potential delays. Highly recommend their services to any business dealing with international trade.",
    rating: 5,
    image: "/professional-woman-headshot-hispanic.png",
  },
]

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  return (
    <section className="py-20 bg-white wave-separator">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-navy mb-4">What Our Clients Say</h2>
          <p className="text-xl text-brand-navy/70 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about our services.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-white to-brand-offwhite rounded-2xl p-8 md:p-12 shadow-xl border border-brand-navy/10"
            >
              <div className="flex items-center justify-center mb-6">
                <Quote className="h-12 w-12 text-brand-teal opacity-50" />
              </div>

              <div className="text-center mb-8">
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-lg md:text-xl text-brand-navy/80 leading-relaxed mb-8 italic">
                  "{testimonials[currentIndex].content}"
                </p>
              </div>

              <div className="flex items-center justify-center space-x-4">
                <img
                  src={testimonials[currentIndex].image || "/placeholder.svg"}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand-teal"
                />
                <div className="text-left">
                  <div className="font-heading font-bold text-brand-navy">{testimonials[currentIndex].name}</div>
                  <div className="text-brand-teal font-medium">{testimonials[currentIndex].role}</div>
                  <div className="text-brand-navy/60 text-sm">{testimonials[currentIndex].company}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center mt-8 space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={prevTestimonial}
              className="rounded-full w-12 h-12 p-0 bg-transparent"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentIndex(index)
                    setIsAutoPlaying(false)
                  }}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${
                    index === currentIndex ? "bg-brand-teal scale-125" : "bg-brand-navy/30 hover:bg-brand-navy/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={nextTestimonial}
              className="rounded-full w-12 h-12 p-0 bg-transparent"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
