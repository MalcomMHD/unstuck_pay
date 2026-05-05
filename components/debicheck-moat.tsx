'use client'

import { motion } from 'framer-motion'
import { fadeUp, slideLeft, stagger } from '@/lib/animations'
import { Check, X } from 'lucide-react'

const features = [
  { name: 'DebiCheck Re-auth', unstuck: true, churnkey: false, stripe: false },
  { name: 'WhatsApp Recovery', unstuck: true, churnkey: false, stripe: false },
  { name: 'SA Salary Timing', unstuck: true, churnkey: false, stripe: false },
  { name: 'Performance Pricing', unstuck: true, churnkey: true, stripe: false },
  { name: 'SA Processor Native', unstuck: true, churnkey: false, stripe: false },
]

const bullets = [
  'DebiCheck via Stitch Money API',
  'WhatsApp via 360dialog at scale',
  'SA salary date retry optimization',
]

export function DebiCheckMoat() {
  return (
    <section
      id="why-sa"
      className="py-28 lg:py-32 px-6 relative"
      style={{
        background: '#0A0A0A',
      }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(58,134,255,0.08), transparent)',
        }}
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="relative z-10 max-w-[1100px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div variants={fadeUp}>
            {/* Caption */}
            <span
              className="text-[12px] font-medium tracking-[0.06em] uppercase text-[var(--azure)] mb-4 block"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Competitive Advantage
            </span>

            {/* Heading */}
            <h2
              className="text-[32px] md:text-[44px] font-bold text-white tracking-[-0.025em] mb-6"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              The only recovery platform built for South Africa.
            </h2>

            {/* Body */}
            <p
              className="text-lg md:text-xl text-white/60 leading-relaxed mb-8"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              DebiCheck re-authentication. WhatsApp-native recovery sequences. SA salary cycle retry intelligence. POPIA compliant architecture. No international competitor offers any of this.
            </p>

            {/* Bullet Points */}
            <ul className="space-y-3 mb-8">
              {bullets.map((bullet, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="text-[var(--azure)]">→</span>
                  <span
                    className="text-base text-white/80"
                    style={{ fontFamily: 'Satoshi, sans-serif' }}
                  >
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>

            {/* CTA Link */}
            <a
              href="#"
              className="inline-flex items-center gap-1 text-[15px] font-medium text-[var(--azure)] hover:text-[var(--neon)] hover:underline transition-colors duration-200"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              See Full Technical Stack →
            </a>
          </motion.div>

          {/* Right Column - Comparison Table */}
          <motion.div
            variants={slideLeft}
            className="border border-white/[0.08] rounded-2xl overflow-hidden"
          >
            {/* Header Row */}
            <div className="grid grid-cols-4 bg-white/[0.02]">
              <div className="p-4" />
              <div className="p-4 bg-[rgba(58,134,255,0.08)] text-center">
                <span
                  className="text-sm font-semibold text-[var(--azure)]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Unstuck
                </span>
              </div>
              <div className="p-4 text-center">
                <span
                  className="text-sm font-medium text-white/60"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Churnkey
                </span>
              </div>
              <div className="p-4 text-center">
                <span
                  className="text-sm font-medium text-white/60"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  Stripe
                </span>
              </div>
            </div>

            {/* Feature Rows */}
            {features.map((feature, i) => (
              <div
                key={i}
                className={`grid grid-cols-4 ${i % 2 === 0 ? 'bg-white/[0.02]' : ''}`}
              >
                <div className="p-4">
                  <span
                    className="text-sm text-white/80"
                    style={{ fontFamily: 'Satoshi, sans-serif' }}
                  >
                    {feature.name}
                  </span>
                </div>
                <div className="p-4 bg-[rgba(58,134,255,0.08)] flex items-center justify-center">
                  {feature.unstuck ? (
                    <Check className="w-5 h-5 text-[var(--azure)]" strokeWidth={3} />
                  ) : (
                    <X className="w-5 h-5 text-white/20" />
                  )}
                </div>
                <div className="p-4 flex items-center justify-center">
                  {feature.churnkey ? (
                    <Check className="w-5 h-5 text-[var(--azure)]" strokeWidth={3} />
                  ) : (
                    <X className="w-5 h-5 text-white/20" />
                  )}
                </div>
                <div className="p-4 flex items-center justify-center">
                  {feature.stripe ? (
                    <Check className="w-5 h-5 text-[var(--azure)]" strokeWidth={3} />
                  ) : (
                    <X className="w-5 h-5 text-white/20" />
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
