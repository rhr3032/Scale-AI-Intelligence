"use client"

import { Navigation } from "./navigation"
import { HeroSection } from "./sections/hero-section"
import { SocialProofBar } from "./sections/social-proof-bar"
import { FeaturesSection } from "./sections/features-section"
import { HowItWorksSection } from "./sections/how-it-works-section"
import { StatsSection } from "./sections/stats-section"
import { TestimonialsSection } from "./sections/testimonials-section"
import { CTASection } from "./sections/cta-section"
import { Footer } from "./sections/footer"

export function PageLoader() {
  return (
    <>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#4ade80] focus:text-black focus:rounded-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Header with Navigation */}
      <header role="banner">
        <Navigation />
      </header>

      {/* Main Content */}
      <main id="main-content" role="main" className="relative bg-black">
        {/* Hero Section */}
        <HeroSection />

        {/* Social Proof Bar */}
        <SocialProofBar />

        {/* Features Section */}
        <FeaturesSection />

        {/* How It Works Section */}
        <HowItWorksSection />

        {/* Stats Section */}
        <StatsSection />

        {/* Testimonials Section */}
        <TestimonialsSection />

        {/* CTA Section */}
        <CTASection />
      </main>

      {/* Footer */}
      <Footer />
    </>
  )
}
