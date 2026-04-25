"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView } from "motion/react"

function CountUp({ target, suffix = "" }: { target: string }) {
  const [display, setDisplay] = useState("0")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  
  useEffect(() => {
    if (!isInView) return
    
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
        const formatted = targetNum >= 100 ? Math.floor(current).toLocaleString() : current.toFixed(1)
        setDisplay(`${prefix}${formatted}${afterNum}`)
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, target])

  return <span ref={ref}>{display}{suffix}</span>
}

const stats = [
  { value: "2.5B+", label: "AI-generated impressions" },
  { value: "99.9%", label: "Platform uptime" },
  { value: "147%", label: "Average ROI increase" },
  { value: "10K+", label: "Marketing teams" },
]

export function StatsSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section className="bg-black relative overflow-hidden py-24 lg:py-32">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/stats-bg.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Background Orbs */}
      <div 
        className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
        style={{
          background: "rgba(74, 222, 128, 0.04)",
          filter: "blur(150px)",
        }}
      />
      <div 
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full"
        style={{
          background: "rgba(34, 211, 238, 0.03)",
          filter: "blur(120px)",
        }}
      />

      <div className="relative z-10 max-w-[1100px] mx-auto px-6 lg:px-12 text-center">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white">
            Trusted by marketing leaders
          </h2>
          <p className="text-white/40 text-base font-body mt-4">
            Numbers that speak for themselves
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6 mt-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="liquid-glass-strong rounded-xl p-8 text-center group hover:border-[#4ade80]/15 transition-all duration-500"
            >
              <div className="font-heading text-4xl md:text-5xl text-[#4ade80]">
                <CountUp target={stat.value} />
              </div>
              <div className="text-white/40 text-sm font-body mt-2">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
