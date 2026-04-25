"use client"

import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { Sparkles, Zap, Users, Shield, Link2, Code2 } from "lucide-react"

const features = [
  {
    icon: Sparkles,
    title: "AI Campaign Generator",
    description: "Create high-converting campaigns in seconds. Our AI analyzes your audience and crafts personalized messaging that resonates.",
  },
  {
    icon: Zap,
    title: "Smart Automation",
    description: "Set up intelligent workflows that trigger at the perfect moment. From welcome series to win-back campaigns, fully automated.",
  },
  {
    icon: Users,
    title: "Audience Intelligence",
    description: "Deep-dive into audience segments with AI-powered insights. Predict behavior, identify trends, and target with precision.",
  },
  {
    icon: Shield,
    title: "Brand Safety",
    description: "AI-powered content review ensures all generated content aligns with your brand guidelines. Consistent voice everywhere.",
  },
  {
    icon: Link2,
    title: "Multi-Channel",
    description: "Manage email, social, ads, and more from one dashboard. Consistent messaging everywhere, orchestrated by AI.",
  },
  {
    icon: Code2,
    title: "API & Integrations",
    description: "Connect to your existing stack. Zapier, HubSpot, Salesforce, and 100+ more integrations out of the box.",
  },
]

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const Icon = feature.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
      className="liquid-glass rounded-xl p-8 group hover:border-[#4ade80]/20 transition-all duration-500 relative overflow-hidden"
    >
      {/* Hover glow effect */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "radial-gradient(circle at center, rgba(74, 222, 128, 0.03) 0%, transparent 70%)",
        }}
      />
      
      {/* Icon */}
      <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center relative z-10">
        <Icon className="w-6 h-6 text-white/80 group-hover:text-[#4ade80] transition-colors" />
      </div>
      
      {/* Title */}
      <h3 className="font-body font-semibold text-white text-lg mt-5 relative z-10">
        {feature.title}
      </h3>
      
      {/* Description */}
      <p className="text-white/50 text-sm font-body font-light mt-2 leading-relaxed relative z-10">
        {feature.description}
      </p>
    </motion.div>
  )
}

export function FeaturesSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section id="features" className="bg-black py-24 lg:py-32 relative overflow-hidden">
      {/* Decorative accent image */}
      <img
        src="/images/features-accent.jpg"
        alt=""
        className="absolute top-0 right-0 w-[600px] h-[600px] object-cover opacity-15 blur-sm pointer-events-none"
      />
      
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Eyebrow */}
          <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-body text-white/70 inline-flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#4ade80]" />
            Features
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white mt-4">
            Everything you need to scale
          </h2>

          {/* Subtext */}
          <p className="text-white/50 text-base font-body mt-4 max-w-[500px]">
            Powerful AI tools designed for modern marketing teams.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-16">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
