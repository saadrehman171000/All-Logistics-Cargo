"use client"

import { useState, useEffect } from "react"
import { WelcomePage } from "./welcome-page"

interface WelcomePageProviderProps {
  children: React.ReactNode
}

export function WelcomePageProvider({ children }: WelcomePageProviderProps) {
  const [showWelcome, setShowWelcome] = useState(true)
  const [hasSeenWelcome, setHasSeenWelcome] = useState(false)

  useEffect(() => {
    // Check if user has seen welcome page before
    const hasSeen = localStorage.getItem("alc-welcome-seen")
    if (hasSeen) {
      setShowWelcome(false)
      setHasSeenWelcome(true)
    }
  }, [])

  const handleWelcomeComplete = () => {
    setShowWelcome(false)
    setHasSeenWelcome(true)
    // Remember that user has seen welcome page
    localStorage.setItem("alc-welcome-seen", "true")
  }

  // Show welcome page only on first visit
  if (showWelcome && !hasSeenWelcome) {
    return <WelcomePage onEnter={handleWelcomeComplete} />
  }

  // Show main content after welcome page
  return <>{children}</>
}
