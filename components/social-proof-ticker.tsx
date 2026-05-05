'use client'

import { motion } from 'framer-motion'
import { fadeIn } from '@/lib/animations'

const companies = [
  'ISP · Fiber Provider',
  'Gym Chain',
  'SaaS Platform',
  'Property Manager',
  'Digital Education',
  'Short-Term Insurer',
]

export function SocialProofTicker() {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={fadeIn}
      className="w-full bg-[var(--surface)] border-t border-b border-[var(--surface-2)] py-5 overflow-hidden"
    >
      <div
        className="relative"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="flex animate-marquee">
          {[...companies, ...companies, ...companies, ...companies].map((company, i) => (
            <div
              key={i}
              className="flex-shrink-0 mx-4 px-4 py-2 border border-[var(--surface-2)] rounded-full"
            >
              <span
                className="text-[13px] font-semibold text-[var(--carbon)] whitespace-nowrap"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
