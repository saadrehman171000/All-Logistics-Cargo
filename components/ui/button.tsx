"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost" | "teal"
  size?: "default" | "sm" | "lg" | "xl"
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = "button"

    const baseClasses =
      "inline-flex items-center justify-center whitespace-nowrap rounded-lg text-base font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"

    const variants = {
      default: "gradient-brand text-white hover:shadow-lg hover:glow-teal transform hover:scale-105",
      secondary:
        "bg-brand-offwhite text-brand-navy border border-brand-navy/20 hover:bg-brand-navy/5 hover:border-brand-navy/40",
      outline: "border border-brand-teal text-brand-teal hover:bg-brand-teal hover:text-white hover:glow-teal",
      ghost: "text-brand-navy hover:bg-brand-navy/10 hover:text-brand-navy",
      teal: "gradient-brand-teal text-white hover:shadow-lg hover:glow-teal-strong transform hover:scale-105",
    }

    const sizes = {
      default: "h-12 px-6 py-3",
      sm: "h-10 px-4 py-2 text-sm",
      lg: "h-14 px-8 py-4 text-lg",
      xl: "h-16 px-10 py-5 text-xl",
    }

    return (
      <motion.button
        whileHover={{ scale: variant === "ghost" ? 1 : 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseClasses, variants[variant], sizes[size], className)}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = "Button"

export { Button }
