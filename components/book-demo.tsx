'use client'

import { motion } from 'framer-motion'
import { fadeUp, slideLeft, stagger } from '@/lib/animations'
import { Calendar } from 'lucide-react'

const bulletPoints = [
  'Live recovery rate calculation for your subscriber base',
  'Integration walkthrough — PayFast, Peach, or Paystack',
  'Founding client pricing confirmed on the call',
]

const trustMicros = ['No obligation', '15 minutes', 'Free estimate']

export function BookDemo() {
  return (
    <section id="book-demo" className="py-28 lg:py-32 px-6 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="max-w-[1100px] mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div variants={fadeUp}>
            {/* Caption */}
            <span
              className="text-[13px] font-medium tracking-[0.06em] uppercase text-[var(--azure)] mb-4 block"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Book A Demo
            </span>

            {/* Heading */}
            <h2
              className="text-[32px] md:text-[44px] font-bold text-[var(--carbon)] tracking-[-0.025em] mb-6"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              See Unstuck working on your own payment data.
            </h2>

            {/* Body */}
            <p
              className="text-lg md:text-xl text-[var(--carbon-60)] leading-relaxed mb-8"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              15 minutes. We&apos;ll model your exact monthly recovery estimate before the call ends. No slides. No sales pitch. Just numbers.
            </p>

            {/* Bullet Points */}
            <ul className="space-y-3">
              {bulletPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[var(--azure)] mt-0.5">→</span>
                  <span
                    className="text-base text-[var(--carbon-60)]"
                    style={{ fontFamily: 'Satoshi, sans-serif' }}
                  >
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column - Booking Card */}
          <motion.div
            variants={slideLeft}
            className="bg-[var(--surface)] border-[1.5px] border-[var(--surface-2)] rounded-2xl p-8 hover:border-[rgba(58,134,255,0.3)] hover:shadow-[0_0_0_1px_rgba(58,134,255,0.1),0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
          >
            {/* Icon */}
            <Calendar className="w-8 h-8 text-[var(--azure)] mb-4" />

            {/* Title */}
            <h3
              className="text-[22px] font-bold text-[var(--carbon)] mb-2"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              15-Minute Recovery Demo
            </h3>

            {/* Body */}
            <p
              className="text-[15px] text-[var(--carbon-60)] leading-relaxed mb-6"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              Select a time that works for you. We&apos;ll prep a recovery estimate for your business before the call.
            </p>

            {/* CTA Button */}
            <a
              href="#waitlist"
              className="block w-full py-4 text-center bg-[var(--carbon)] text-white text-base font-semibold rounded-xl hover:shadow-[0_0_0_3px_var(--neon-glow)] transition-all duration-200"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              Book Your Demo →
            </a>

            {/* Trust Micros */}
            <div className="mt-4 flex items-center justify-center gap-2 text-[13px] text-[var(--carbon-40)]">
              {trustMicros.map((micro, i) => (
                <span key={i} className="flex items-center gap-2">
                  {i > 0 && <span>·</span>}
                  <span style={{ fontFamily: 'var(--font-inter)' }}>{micro}</span>
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
