"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "Scale has completely transformed how we approach campaign creation. What used to take our team days now happens in minutes. The AI suggestions are remarkably on-point.",
    name: "Sarah Chen",
    role: "VP Marketing, AdTech Co",
  },
  {
    quote: "The ROI we've seen since switching to Scale is incredible. Our conversion rates are up 85% and we're spending a fraction of the time on campaign management.",
    name: "Marcus Rodriguez",
    role: "CMO, GrowthLab",
  },
  {
    quote: "Finally, an AI tool that actually understands brand voice. Scale keeps our messaging consistent across every channel while saving us 40+ hours per week.",
    name: "Emily Watson",
    role: "Head of Content, BrandForce",
  },
]

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 12 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="bg-white rounded-xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_40px_rgba(0,0,0,0.1)] transition-shadow duration-300"
    >
      {/* Stars */}
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 text-[#4ade80] fill-[#4ade80]" />
        ))}
      </div>

      {/* Quote */}
      <p className="text-[#0a0a0a]/70 text-sm font-body leading-relaxed mt-4">
        {testimonial.quote}
      </p>

      {/* Divider */}
      <div className="w-full h-px bg-black/5 mt-6" />

      {/* Author */}
      <div className="flex items-center gap-3 mt-4">
        <div className="w-10 h-10 rounded-full bg-[#4ade80]/10 flex items-center justify-center">
          <span className="text-[#4ade80] font-body font-semibold text-sm">
            {testimonial.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <div className="font-body font-semibold text-sm text-[#0a0a0a]">
            {testimonial.name}
          </div>
          <div className="text-[#0a0a0a]/40 text-xs font-body">
            {testimonial.role}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TestimonialsSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section className="bg-[#f5f5f5] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Eyebrow */}
          <div className="rounded-full px-4 py-1.5 bg-black text-white text-xs font-body inline-flex items-center gap-2">
            <Star className="w-3.5 h-3.5" />
            Testimonials
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-[#0a0a0a] mt-4">
            Loved by marketers everywhere
          </h2>

          {/* Subtext */}
          <p className="text-[#0a0a0a]/50 text-base font-body mt-4">
            See what marketing leaders are saying about our platform
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
