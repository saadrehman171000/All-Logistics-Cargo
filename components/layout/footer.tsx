import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"

const navigation = {
  services: [
    { name: "Air Freight", href: "/services#air-freight" },
    { name: "Ocean Freight", href: "/services#ocean-freight" },
    { name: "Warehousing", href: "/services#warehousing" },
    { name: "Customs Clearance", href: "/services#customs" },
  ],
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Team", href: "/about#team" },
    { name: "Careers", href: "/careers" },
    { name: "News", href: "/blog" },
  ],
  support: [
    { name: "Contact Us", href: "/contact" },
    { name: "Track Shipment", href: "/track" },
    { name: "Get Quote", href: "/contact" },
    { name: "Support Center", href: "/support" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
  ],
}

const socialLinks = [
  { name: "LinkedIn", href: "#", icon: Linkedin },
  { name: "Twitter", href: "#", icon: Twitter },
  { name: "Facebook", href: "#", icon: Facebook },
]

export function Footer() {
  return (
    <footer className="bg-brand-deep text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-8 group">
              <div className="relative">
                {/* Animated multi-layer teal glow effects */}
                <div className="absolute inset-0 bg-brand-teal/20 rounded-full blur-3xl scale-125 group-hover:bg-brand-teal/35 transition-all duration-700 animate-pulse-slow" />
                <div className="absolute inset-0 bg-brand-teal/15 rounded-full blur-2xl scale-115 group-hover:bg-brand-teal/25 transition-all duration-600 animate-bounce-slow" />
                <div className="absolute inset-0 bg-brand-teal/10 rounded-full blur-xl scale-110 group-hover:bg-brand-teal/20 transition-all duration-500 animate-float" />
                
                {/* Animated accent glow */}
                <div className="absolute inset-0 bg-brand-aqua/10 rounded-full blur-2xl scale-120 group-hover:bg-brand-aqua/20 transition-all duration-800 animate-spin-slow" />
                
                {/* Animated particle effects */}
                <div className="absolute -top-2 -left-2 w-2 h-2 bg-brand-teal/40 rounded-full blur-sm group-hover:bg-brand-teal/60 transition-all duration-500 animate-float-delayed" />
                <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-brand-aqua/50 rounded-full blur-sm group-hover:bg-brand-aqua/70 transition-all duration-500 animate-bounce-delayed" />
                <div className="absolute -bottom-1 -left-1 w-1 h-1 bg-brand-teal/30 rounded-full blur-sm group-hover:bg-brand-teal/50 transition-all duration-500 animate-pulse-delayed" />
                
                {/* Additional animated elements */}
                <div className="absolute top-0 left-1/2 w-1 h-1 bg-brand-teal/60 rounded-full animate-ping" />
                <div className="absolute bottom-0 right-1/2 w-1.5 h-1.5 bg-brand-aqua/50 rounded-full animate-ping-delayed" />
                
                {/* Animated logo container */}
                <div className="relative transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-300 animate-logo-float">
                  <Image
                    src="/logo.png"
                    alt="ALC – All Logistics Cargo"
                    width={400}
                    height={133}
                    className="h-32 w-auto footer-logo-shadow footer-logo-glow filter-contrast-125 transition-all duration-300 group-hover:animate-pulse"
                    priority
                  />
                  
                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 to-brand-aqua/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                </div>
              </div>
            </Link>
            <p className="text-white/80 mb-6 leading-relaxed max-w-md">
              Streamlining logistics for seamless operations with over 25 years of experience in global freight
              solutions.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-brand-teal flex-shrink-0" />
                <span className="text-white/80">123 Logistics Ave, Compton, CA 90220</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-teal flex-shrink-0" />
                <span className="text-white/80">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-brand-teal flex-shrink-0" />
                <span className="text-white/80">info@alllogisticscargo.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/80 hover:text-brand-teal transition-colors duration-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Company</h3>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/80 hover:text-brand-teal transition-colors duration-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Support</h3>
            <ul className="space-y-3">
              {navigation.support.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white/80 hover:text-brand-teal transition-colors duration-200">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-white/60 text-sm">© 2024 All Logistics Cargo. All rights reserved.</p>
              <div className="flex space-x-6">
                {navigation.legal.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-white/60 hover:text-brand-teal text-sm transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="flex space-x-4">
              {socialLinks.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-white/60 hover:text-brand-teal transition-colors duration-200"
                    aria-label={item.name}
                  >
                    <Icon size={20} />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
