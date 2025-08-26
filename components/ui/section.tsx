"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  animate?: boolean
  delay?: number
  waveSeparator?: boolean
}

const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className, children, animate = true, delay = 0, waveSeparator = false, ...props }, ref) => {
    const sectionVariants = {
      hidden: { opacity: 0, y: 50 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.6,
          delay,
          ease: "easeOut",
        },
      },
    }

    const SectionComponent = animate ? motion.section : "section"

    return (
      <SectionComponent
        ref={ref}
        className={cn("relative", waveSeparator && "wave-separator", className)}
        variants={animate ? sectionVariants : undefined}
        initial={animate ? "hidden" : undefined}
        whileInView={animate ? "visible" : undefined}
        viewport={animate ? { once: true, margin: "-100px" } : undefined}
        {...props}
      >
        {children}
      </SectionComponent>
    )
  },
)
Section.displayName = "Section"

export { Section }
