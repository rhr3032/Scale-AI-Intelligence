"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "motion/react"

function CountUp({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [display, setDisplay] = useState("0")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  useEffect(() => {
    if (!isInView) return
    
    // Extract number from target
    const numMatch = target.match(/[\d.]+/)
    if (!numMatch) {
      setDisplay(target)
      return
    }
    
    const targetNum = parseFloat(numMatch[0])
    const prefix = target.slice(0, target.indexOf(numMatch[0]))
    const afterNum = target.slice(target.indexOf(numMatch[0]) + numMatch[0].length)
    
    const duration = 2000
    const steps = 60
    const stepValue = targetNum / steps
    let current = 0

    const timer = setInterval(() => {
      current += stepValue
      if (current >= targetNum) {
        setDisplay(target)
        clearInterval(timer)
      } else {
        setDisplay(`${prefix}${Math.floor(current)}${afterNum}`)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, target])

  return <span ref={ref}>{display}{suffix}</span>
}

export function SocialProofBar() {
  const stats = [
    { value: "85%", label: "increase in conversions", company: "AdTech Co" },
    { value: "3x", label: "faster campaign creation", company: "GrowthLab" },
    { value: "10M+", label: "emails optimized monthly", company: "MailScale" },
    { value: "40hrs", label: "saved per week", company: "BrandForce" },
  ]

  const logos = ["Stripe", "Notion", "Linear", "Vercel", "Raycast", "Arc"]

  return (
    <section className="bg-[#0a0a0a] border-t border-b border-white/5 py-12">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Label */}
        <p className="text-white/30 text-xs font-body uppercase tracking-[0.2em] text-center mb-8">
          Trusted by marketing teams at leading companies
        </p>

        {/* Logo strip */}
        <div className="flex items-center justify-center gap-12 md:gap-16 flex-wrap">
          {logos.map((logo, index) => (
            <motion.span
              key={logo}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="text-white/20 text-lg font-body font-semibold hover:text-white/40 transition-colors cursor-default"
            >
              {logo}
            </motion.span>
          ))}
        </div>

        {/* Client result stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-[1000px] mx-auto mt-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-[#4ade80] font-heading text-3xl md:text-4xl">
                <CountUp target={stat.value} />
              </div>
              <div className="text-white/50 text-sm font-body mt-1">{stat.label}</div>
              <div className="text-white/25 text-xs font-body mt-0.5">— {stat.company}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
