'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/animations'
import { Check } from 'lucide-react'

const trustPoints = [
  'Zero monthly fee for founding clients',
  'Performance-only — risk-free',
  'Integration takes 15 minutes',
]

export function Waitlist() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = () => {
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section
      id="waitlist"
      className="py-28 lg:py-40 px-6 relative"
      style={{
        background:
          'linear-gradient(135deg, #0A0A0A 0%, #0d1b2a 60%, #0A0A0A 100%)',
      }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 70% at 50% 50%, rgba(58,134,255,0.12), transparent)',
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="relative z-10 max-w-[680px] mx-auto text-center"
      >
        {/* Caption */}
        <motion.span
          variants={fadeUp}
          className="text-[13px] font-medium tracking-[0.06em] uppercase text-[var(--azure)] mb-4 block"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Early Access
        </motion.span>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="text-[40px] md:text-[56px] font-extrabold text-white tracking-[-0.03em] mb-6"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Get in before we open to the public.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={fadeUp}
          className="text-lg md:text-xl text-white/60 leading-relaxed mb-10"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          We&apos;re personally onboarding the first 10 SA businesses at zero monthly cost. Performance fee only. Limited to qualifying subscription businesses.
        </motion.p>

        {/* Email Form */}
        <motion.div variants={fadeUp}>
          {!submitted ? (
            <>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
                <input
                  type="email"
                  placeholder="you@company.co.za"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full sm:w-[340px] px-5 py-4 rounded-xl bg-white/[0.06] border-[1.5px] border-white/[0.12] text-white placeholder:text-white/30 focus:border-[var(--azure)] focus:shadow-[0_0_0_3px_var(--azure-dim)] outline-none transition-all duration-200"
                  style={{ fontFamily: 'var(--font-inter)' }}
                />
                <button
                  onClick={handleSubmit}
                  className="w-full sm:w-auto px-8 py-4 bg-[var(--carbon)] text-white text-base font-semibold rounded-xl hover:shadow-[0_0_0_3px_var(--neon-glow),0_20px_40px_rgba(0,207,255,0.15)] hover:scale-[1.02] transition-all duration-200"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Join Waitlist
                </button>
              </div>
              <p
                className="text-[13px] text-white/40"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                No credit card. No commitment. We&apos;ll reach out within 24 hours.
              </p>
            </>
          ) : (
            <div className="py-6 px-8 bg-white/[0.06] border border-white/[0.12] rounded-xl">
              <p
                className="text-lg text-white font-medium"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Thanks! We&apos;ll be in touch within 24 hours.
              </p>
            </div>
          )}
        </motion.div>

        {/* Trust Points */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          {trustPoints.map((point, i) => (
            <div key={i} className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[var(--azure)]" />
              <span
                className="text-sm text-white/60"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                {point}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
