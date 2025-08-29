import Link from "next/link"
import Image from "next/image"
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook } from "lucide-react"

const navigation = {
  services: [
    { name: "Air Freight", href: "/services#air-freight" },
    { name: "Ocean Freight", href: "/services#ocean-freight" },
    { name: "Warehousing", href: "/services#warehousing" },
    { name: "Customs Clearance", href: "/services#customs" },
    { name: "Export Trading", href: "/services#export-trading" },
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
    { name: "Customer Portal", href: "/portal" },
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
    <footer className="bg-gradient-to-br from-brand-deep via-brand-navy to-brand-charcoal text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-brand-teal/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-brand-aqua/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-brand-teal/5 to-brand-aqua/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-16">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-8 group">
              <div className="relative">
                {/* Animated multi-layer teal glow effects */}
                <div className="absolute inset-0 bg-brand-teal/20 rounded-full blur-3xl scale-125 group-hover:bg-brand-teal/35 transition-all duration-700" />
                <div className="absolute inset-0 bg-brand-teal/15 rounded-full blur-2xl scale-115 group-hover:bg-brand-teal/25 transition-all duration-600" />
                <div className="absolute inset-0 bg-brand-teal/10 rounded-full blur-xl scale-110 group-hover:bg-brand-teal/20 transition-all duration-500" />
                
                {/* Animated accent glow */}
                <div className="absolute inset-0 bg-brand-aqua/10 rounded-full blur-2xl scale-120 group-hover:bg-brand-aqua/20 transition-all duration-800" />
                
                {/* Animated particle effects */}
                <div className="absolute -top-2 -left-2 w-2 h-2 bg-brand-teal/40 rounded-full blur-sm group-hover:bg-brand-teal/60 transition-all duration-500" />
                <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-brand-aqua/50 rounded-full blur-sm group-hover:bg-brand-aqua/70 transition-all duration-500" />
                <div className="absolute -bottom-1 -left-1 w-1 h-1 bg-brand-teal/30 rounded-full blur-sm group-hover:bg-brand-teal/50 transition-all duration-500" />
                
                {/* Additional animated elements */}
                <div className="absolute top-0 left-1/2 w-1 h-1 bg-brand-teal/60 rounded-full" />
                <div className="absolute bottom-0 right-1/2 w-1.5 h-1.5 bg-brand-aqua/50 rounded-full" />
                
                {/* Animated logo container */}
                <div className="relative transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-300">
                  <Image
                    src="/logo.png"
                    alt="ALC – All Logistics Cargo"
                    width={400}
                    height={133}
                    className="h-32 w-auto footer-logo-shadow footer-logo-glow filter-contrast-125 transition-all duration-300 group-hover:animate-pulse"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-teal/20 to-brand-aqua/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
                </div>
              </div>
            </Link>
            <p className="text-white/80 mb-6 leading-relaxed max-w-md">
              Streamlining logistics for seamless operations with over 25 years of experience in global freight solutions. We don't just ship cargo—we build pathways to new markets.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 group">
                <MapPin size={18} className="text-brand-teal flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white/80 group-hover:text-white transition-colors duration-300">
                  2320 North Alameda Street, Compton, CA 90222
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone size={18} className="text-brand-teal flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white/80 group-hover:text-white transition-colors duration-300">
                  (310) 609-0144 | (732) 773-0800
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone size={18} className="text-brand-teal flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white/80 group-hover:text-white transition-colors duration-300">
                  Fax: (310) 609-0147
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <span className="text-brand-teal flex-shrink-0 group-hover:scale-110 transition-transform duration-300">🕒</span>
                <span className="text-white/80 group-hover:text-white transition-colors duration-300">
                  Mon–Fri, 8:00 AM – 5:00 PM PST
                </span>
              </div>
              <div className="flex items-center space-x-3 group">
                <Mail size={18} className="text-brand-teal flex-shrink-0 group-hover:scale-110 transition-transform duration-300" />
                <span className="text-white/80 group-hover:text-white transition-colors duration-300">
                  info@alllogisticscargo.com
                </span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-brand-teal">Services</h3>
            <ul className="space-y-3">
              {navigation.services.map((item, index) => (
                <li
                  key={item.name}
                >
                  <Link 
                    href={item.href} 
                    className="text-white/80 hover:text-brand-teal transition-colors duration-200 group flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-brand-teal rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-brand-teal">Company</h3>
            <ul className="space-y-3">
              {navigation.company.map((item, index) => (
                <li
                  key={item.name}
                >
                  <Link 
                    href={item.href} 
                    className="text-white/80 hover:text-brand-teal transition-colors duration-200 group flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-brand-teal rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-brand-teal">Support</h3>
            <ul className="space-y-3">
              {navigation.support.map((item, index) => (
                <li
                  key={item.name}
                >
                  <Link 
                    href={item.href} 
                    className="text-white/80 hover:text-brand-teal transition-colors duration-200 group flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-brand-teal rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6">
              <p className="text-white/60 text-sm">© 2025 All Logistics Cargo. All rights reserved.</p>
              <div className="flex space-x-6">
                {navigation.legal.map((item, index) => (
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
              {socialLinks.map((item, index) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.name}
                  >
                    <Link
                      href={item.href}
                      className="text-white/60 hover:text-brand-teal transition-all duration-300 p-2 rounded-lg hover:bg-white/10"
                      aria-label={item.name}
                    >
                      <Icon size={20} />
                    </Link>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
