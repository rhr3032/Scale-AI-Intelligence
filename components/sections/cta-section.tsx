"use client"

import { ArrowRight } from "lucide-react"

export function CTASection() {
  return (
    <section className="bg-black relative overflow-hidden py-32 lg:py-40">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/cta-bg.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        {/* Gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,1) 100%)",
          }}
        />
      </div>

      {/* Background Orb */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full"
        style={{
          background: "rgba(74, 222, 128, 0.06)",
          filter: "blur(200px)",
        }}
      />

      <div className="relative z-10 text-center max-w-[700px] mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white leading-[0.9]">
          Ready to scale your marketing?
        </h2>

        {/* Subtext */}
        <p className="text-white/50 text-base font-body mt-6">
          Join 10,000+ marketing teams already using Scale to drive results.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-10 justify-center">
          <button className="flex items-center justify-center gap-2 bg-[#4ade80] text-black font-semibold font-body px-8 py-4 rounded-full text-sm hover:shadow-[0_0_40px_rgba(74,222,128,0.3)] transition-all duration-300">
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="liquid-glass-strong rounded-full px-8 py-4 text-white text-sm font-medium font-body hover:bg-white/10 transition-all">
            Schedule a Demo
          </button>
        </div>

        {/* Trust */}
        <p className="text-white/25 text-xs mt-6 font-body">
          No credit card required · 14-day free trial · Cancel anytime
        </p>
      </div>
    </section>
  )
}
