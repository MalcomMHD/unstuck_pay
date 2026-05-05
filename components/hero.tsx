'use client'

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { fadeUp, fadeIn, scaleIn, stagger } from '@/lib/animations'
import { TrendingUp } from 'lucide-react'

function AnimatedNumber({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { duration: 1500 })
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayValue(Math.round(latest))
    })
    return unsubscribe
  }, [springValue])

  return (
    <span ref={ref}>
      {prefix}{displayValue.toLocaleString()}{suffix}
    </span>
  )
}

function DashboardMockup() {
  const recoveries = [
    { initials: 'JM', ref: 'ISP Client #047', status: 'Recovered', amount: 'R 699' },
    { initials: 'SK', ref: 'Fiber Sub #182', status: 'Recovered', amount: 'R 1,249' },
    { initials: 'TN', ref: 'Gym Member #094', status: 'Recovered', amount: 'R 549' },
  ]

  const sparklineHeights = [40, 65, 45, 80, 55, 90, 70, 85]

  return (
    <motion.div
      variants={scaleIn}
      className="w-full max-w-[860px] mx-auto mt-16 rounded-[20px] border border-black/[0.08] overflow-hidden"
      style={{ boxShadow: '0 40px 80px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.04)' }}
    >
      {/* Title Bar */}
      <div className="bg-[#0A0A0A] h-11 flex items-center px-4 gap-2">
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
          <div className="w-2.5 h-2.5 rounded-full bg-[#27CA40]" />
        </div>
        <span className="flex-1 text-center text-[13px] font-medium text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
          Unstuck Payments — Recovery Dashboard
        </span>
        <div className="w-16" />
      </div>

      {/* Dashboard Body */}
      <div className="bg-[#0F0F0F] p-6">
        {/* Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Recovered This Month */}
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-4">
            <div className="flex items-end gap-2">
              <span className="text-[28px] font-bold text-[var(--azure)]" style={{ fontFamily: 'var(--font-inter)' }}>
                R <AnimatedNumber value={84220} />
              </span>
              <TrendingUp className="w-4 h-4 text-green-400 mb-1.5" />
            </div>
            <span className="text-xs font-normal text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
              Recovered This Month
            </span>
          </div>

          {/* Recovery Rate */}
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-4">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[28px] font-bold text-white" style={{ fontFamily: 'var(--font-inter)' }}>
                  <AnimatedNumber value={63} suffix="%" />
                </span>
                <p className="text-xs font-normal text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
                  Recovery Rate
                </p>
              </div>
              {/* Sparkline */}
              <div className="flex items-end gap-0.5 h-10">
                {sparklineHeights.map((height, i) => (
                  <div
                    key={i}
                    className="w-1.5 bg-[var(--azure)] rounded-t-sm"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Active Sequences */}
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-4">
            <span className="text-[28px] font-bold text-white" style={{ fontFamily: 'var(--font-inter)' }}>
              <AnimatedNumber value={12} />
            </span>
            <p className="text-xs font-normal text-white/60" style={{ fontFamily: 'var(--font-inter)' }}>
              Active Sequences
            </p>
          </div>
        </div>

        {/* Recent Recoveries Table */}
        <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl overflow-hidden">
          <div className="px-4 py-3 border-b border-white/[0.06]">
            <span className="text-sm font-medium text-white/80" style={{ fontFamily: 'var(--font-inter)' }}>
              Recent Recoveries
            </span>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {recoveries.map((recovery, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[var(--azure)] flex items-center justify-center">
                    <span className="text-xs font-semibold text-white" style={{ fontFamily: 'var(--font-inter)' }}>
                      {recovery.initials}
                    </span>
                  </div>
                  <span className="text-sm text-white/80" style={{ fontFamily: 'var(--font-inter)' }}>
                    {recovery.ref}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-2.5 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-full">
                    {recovery.status}
                  </span>
                  <span className="text-sm font-medium text-white/90 w-20 text-right" style={{ fontFamily: 'var(--font-inter)' }}>
                    {recovery.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 px-6 overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(58,134,255,0.08), transparent)'
        }}
      />
      
      {/* Noise texture */}
      <div className="noise-texture absolute inset-0 pointer-events-none" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={stagger}
        className="relative z-10 w-full max-w-4xl mx-auto text-center"
      >
        {/* Eyebrow Badge */}
        <motion.div variants={fadeUp} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--azure-dim)] border border-[rgba(58,134,255,0.2)] hover:border-[rgba(58,134,255,0.5)] hover:bg-[rgba(58,134,255,0.18)] transition-all duration-200 cursor-default">
            <span className="w-2 h-2 rounded-full bg-[var(--azure)]" />
            <span className="text-[13px] font-medium text-[var(--azure)]" style={{ fontFamily: 'var(--font-inter)' }}>
              Early Access Open — 10 founding client spots
            </span>
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-[48px] md:text-[64px] lg:text-[80px] font-extrabold text-[var(--carbon)] leading-[1.05] tracking-[-0.04em] max-w-[820px] mx-auto text-balance"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Stop Losing Revenue
          <br />
          to <span className="gradient-text">Failed Payments.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          className="mt-6 text-lg md:text-xl text-[var(--carbon-60)] max-w-[560px] mx-auto leading-relaxed"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          Unstuck Payments recovers failed debit orders, DebiCheck mandates, and expired cards automatically via Email, WhatsApp, and SMS. You pay only when we succeed.
        </motion.p>

        {/* CTA Row */}
        <motion.div variants={fadeUp} className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#waitlist"
            className="w-full sm:w-auto px-8 py-4 bg-[var(--carbon)] text-white text-[17px] font-semibold rounded-xl hover:bg-[#1a1a1a] hover:shadow-[0_0_0_4px_var(--neon-glow),0_20px_40px_rgba(0,0,0,0.2)] hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Get Early Access
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-4 border-[1.5px] border-[var(--carbon-30)] text-[var(--carbon)] text-[17px] font-medium rounded-xl hover:border-[var(--carbon)] hover:bg-[var(--surface)] transition-all duration-200"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            See How It Works
          </a>
        </motion.div>

        {/* Trust Strip */}
        <motion.div
          variants={fadeIn}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 text-[13px] font-medium text-[var(--carbon-40)]"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          <span>No monthly fee to start</span>
          <span className="text-[var(--carbon-30)]">·</span>
          <span>PayFast & Peach Payments native</span>
          <span className="text-[var(--carbon-30)]">·</span>
          <span>POPIA compliant</span>
        </motion.div>

        {/* Dashboard Mockup */}
        <DashboardMockup />
      </motion.div>
    </section>
  )
}
