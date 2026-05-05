'use client'

import { motion } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/animations'

const stats = [
  { value: '5–15%', label: 'of MRR lost to failed payments monthly' },
  { value: '80%', label: 'never recovered — written off permanently' },
  { value: 'R 750M+', label: 'recoverable fee opportunity in SA annually' },
]

export function Problem() {
  return (
    <section className="py-28 lg:py-36 px-6 bg-white">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={stagger}
        className="max-w-[1100px] mx-auto"
      >
        {/* Section Label */}
        <motion.span
          variants={fadeUp}
          className="block text-center text-[13px] font-medium tracking-[0.06em] uppercase text-[var(--azure)] mb-4"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          The Problem
        </motion.span>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="text-center text-[32px] md:text-[44px] font-bold text-[var(--carbon)] tracking-[-0.025em] max-w-[680px] mx-auto text-balance"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Your billing team sends one email. Then writes it off.
        </motion.h2>

        {/* Body */}
        <motion.p
          variants={fadeUp}
          className="mt-6 text-center text-lg md:text-xl text-[var(--carbon-60)] max-w-[680px] mx-auto leading-relaxed"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          5–15% of your monthly recurring revenue fails silently every billing cycle. Most businesses recover less than 20% of it. The rest is permanent loss.
        </motion.p>

        {/* Stat Cards */}
        <motion.div
          variants={stagger}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="bg-[var(--surface)] border border-[var(--surface-2)] rounded-[20px] p-8 hover:border-[rgba(58,134,255,0.3)] hover:shadow-[0_0_0_1px_rgba(58,134,255,0.1),0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300 group"
            >
              <span
                className="block text-[48px] md:text-[64px] font-extrabold tracking-[-0.04em] gradient-text"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {stat.value}
              </span>
              <span
                className="block mt-2 text-base text-[var(--carbon-60)]"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
