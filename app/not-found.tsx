"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ArrowLeft, Package, Home } from "lucide-react"

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="pt-20 md:pt-24 min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-offwhite to-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="mb-8">
              <Package className="h-24 w-24 text-brand-teal mx-auto mb-6" />
              <h1 className="font-heading text-6xl md:text-8xl font-bold text-brand-navy mb-4">404</h1>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-brand-navy mb-4">Shipment Not Found</h2>
              <p className="text-xl text-brand-navy/70 mb-8 leading-relaxed">
                Looks like this page has been shipped to the wrong address. Let's get you back on track.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="teal" size="lg" asChild className="group">
                <Link href="/">
                  <Home className="mr-2 h-5 w-5" />
                  Go Home
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="group bg-transparent">
                <Link href="/contact">
                  <ArrowLeft className="mr-2 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                  Contact Support
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}
