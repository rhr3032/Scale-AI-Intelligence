"use client"

import { useRef } from "react"
import { motion, useInView } from "motion/react"
import { CheckCircle2 } from "lucide-react"

const steps = [
  {
    step: 1,
    title: "Describe your campaign goals",
    description: "Tell our AI what you want to achieve. Whether it's driving signups, boosting sales, or increasing engagement — just describe it in plain English.",
    checklist: ["Natural language input", "Goal-based optimization", "Audience targeting suggestions", "Budget recommendations"],
    direction: "right" as const,
  },
  {
    step: 2,
    title: "AI generates your campaign",
    description: "Our AI engine creates optimized copy, designs, and targeting strategies. Review, edit, and approve — you're always in control.",
    checklist: ["Multi-variant generation", "A/B test suggestions", "Channel-specific optimization", "Real-time preview"],
    direction: "left" as const,
  },
  {
    step: 3,
    title: "Launch and optimize",
    description: "Deploy across all channels with one click. Our AI continuously monitors performance and suggests optimizations in real-time.",
    checklist: ["One-click deployment", "Real-time analytics", "Auto-optimization", "Performance alerts"],
    direction: "right" as const,
  },
]

function StepVisual({ step }: { step: number }) {
  const imageSrc = `/images/step-${step}.jpg`
  
  return (
    <div className="liquid-glass rounded-xl aspect-[4/3] w-full max-w-[500px] relative overflow-hidden">
      <img
        src={imageSrc}
        alt={`Step ${step} illustration`}
        className="w-full h-full object-contain"
      />
    </div>
  )
}

function Step({ data, index }: { data: typeof steps[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const isReversed = data.direction === "left"

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isReversed ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-20 ${isReversed ? "lg:flex-row-reverse" : ""}`}
    >
      {/* Visual */}
      <div className="w-full lg:w-1/2">
        <StepVisual step={data.step} />
      </div>

      {/* Content */}
      <div className="w-full lg:w-1/2">
        <span className="text-[#4ade80] text-xs font-body font-medium uppercase tracking-[0.15em] px-3 py-1 bg-[#4ade80]/10 rounded-full inline-block">
          Step {data.step}
        </span>
        <h3 className="text-2xl md:text-3xl font-heading italic text-white mt-4">
          {data.title}
        </h3>
        <p className="text-white/50 text-sm font-body leading-relaxed mt-3 max-w-[400px]">
          {data.description}
        </p>
        <ul className="flex flex-col gap-2 mt-5">
          {data.checklist.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#4ade80]" />
              <span className="text-white/70 text-sm font-body">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export function HowItWorksSection() {
  const headerRef = useRef(null)
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" })

  return (
    <section className="bg-[#050505] py-24 lg:py-32">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 24 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="liquid-glass rounded-full px-4 py-1.5 text-xs font-body text-white/70 inline-flex mx-auto">
            How it works
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white mt-4">
            From idea to campaign in minutes
          </h2>
          <p className="text-white/50 text-base font-body mt-4">
            Three simple steps to transform your marketing workflow.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="flex flex-col gap-20 mt-20">
          {steps.map((step, index) => (
            <Step key={step.step} data={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
