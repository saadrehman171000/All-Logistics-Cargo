import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { QuoteForm } from "@/components/sections/quote-form"

export default function QuotePage() {
  return (
    <>
      <Header />
      <main className="pt-28 md:pt-32">
        {/* Hero Section */}
        <div className="py-20 bg-gradient-to-r from-slate-800 to-slate-900 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute inset-0">
            <div className="absolute top-20 left-20 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-20 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl" />
          </div>
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get Your Custom Quote
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Tell us about your logistics needs and we'll provide you with a detailed, 
              competitive quote within 24 hours.
            </p>
          </div>
        </div>

        {/* Quote Form Section */}
        <div className="py-16 bg-gradient-to-br from-slate-50 via-white to-slate-50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <QuoteForm />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
