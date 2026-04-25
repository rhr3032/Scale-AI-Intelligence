"use client"

import { useEffect, useState, useRef } from "react"
import { motion, useInView } from "motion/react"
import { ArrowRight, Play, BarChart3, Users, Zap, TrendingUp } from "lucide-react"
import { VideoBackground } from "@/components/video-background"

function BlurWord({ word, index }: { word: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, filter: "blur(10px)", y: 20 }}
      animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      transition={{
        delay: index * 0.08,
        duration: 0.5,
        ease: "easeOut",
      }}
      className="inline-block mr-[0.25em]"
    >
      {word}
    </motion.span>
  )
}

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const stepValue = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += stepValue
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, target])

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  )
}

export function HeroSection() {
  const statsRef = useRef(null)
  const statsInView = useInView(statsRef, { once: true })

  const headingLine1 = "Scale Your Marketing"
  const headingLine2 = "with AI Intelligence"

  const stats = [
    { icon: BarChart3, value: 10, suffix: "M+", label: "Campaigns Created" },
    { icon: Users, value: 50, suffix: "K+", label: "Active Users" },
    { icon: Zap, value: 98, suffix: "%", label: "Time Saved" },
    { icon: TrendingUp, value: 3, suffix: "x", label: "ROI Increase" },
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        {/* Top to bottom gradient overlay */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,1) 100%)",
          }}
        />
        {/* Side overlays for vignette effect */}
        <div 
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to right, rgba(0,0,0,0.3) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.3) 100%)",
          }}
        />
      </div>

      {/* Video Background */}
      <div className="absolute inset-0 overflow-hidden">
        <VideoBackground />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Background Effects */}
      <div className="absolute inset-0 grid-background opacity-30" />
      
      {/* Gradient Orbs */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full animate-float"
        style={{
          background: "radial-gradient(circle, rgba(74, 222, 128, 0.08) 0%, transparent 70%)",
          filter: "blur(120px)",
        }}
      />
      <div 
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.05) 0%, transparent 70%)",
          filter: "blur(100px)",
        }}
      />
      
      {/* Noise Texture */}
      <div className="absolute inset-0 noise-texture pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-[1200px] mx-auto pt-32 pb-20">
        {/* Eyebrow Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="liquid-glass rounded-full px-4 py-1.5 mb-8 inline-flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
          <span className="text-[#4ade80] text-xs font-body font-medium">New</span>
          <span className="w-px h-3 bg-white/20" />
          <span className="text-white/70 text-xs font-body">AI-powered marketing automation</span>
        </motion.div>

        {/* Heading */}
        <h1 className="text-5xl md:text-6xl lg:text-[5.5rem] font-heading italic leading-[0.9] tracking-tight">
          <span className="block text-white">
            {headingLine1.split(" ").map((word, i) => (
              <BlurWord key={i} word={word} index={i} />
            ))}
          </span>
          <span className="block text-[#4ade80]/90">
            {headingLine2.split(" ").map((word, i) => (
              <BlurWord key={i} word={word} index={i + headingLine1.split(" ").length} />
            ))}
          </span>
        </h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-white/50 font-body font-light text-base md:text-lg max-w-[560px] mx-auto mt-6"
        >
          Generate campaigns, analyze performance, and automate your marketing workflow. All powered by advanced AI.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mt-10 justify-center"
        >
          <button className="flex items-center justify-center gap-2 bg-[#4ade80] text-black font-medium font-body px-8 py-3.5 rounded-full text-sm hover:shadow-[0_0_30px_rgba(74,222,128,0.3)] transition-all duration-300">
            Start Free Trial
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center justify-center gap-2 liquid-glass-strong rounded-full px-8 py-3.5 text-white text-sm font-medium font-body hover:bg-white/10 transition-all">
            <Play className="w-4 h-4" />
            Watch Demo
          </button>
        </motion.div>

        {/* Trust Line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="text-white/30 text-xs mt-6 font-body"
        >
          No credit card required. 14-day free trial.
        </motion.p>

        {/* Stats Card */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={statsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.7, type: "spring" }}
          className="liquid-glass rounded-2xl px-6 md:px-8 py-6 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-[800px] mx-auto"
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <stat.icon className="w-5 h-5 text-[#4ade80]/60 mx-auto mb-2" />
              <div className="font-heading text-3xl md:text-4xl text-[#4ade80]">
                <CountUp target={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/40 text-xs font-body mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
