'use client'

import { motion } from 'framer-motion'
import { fadeUp, stagger, scaleIn, drawLine } from '@/lib/animations'
import { XCircle, Zap, CheckCircle2 } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: XCircle,
    title: 'Payment Fails',
    description: 'Your payment processor notifies us the moment a debit order, card charge, or DebiCheck mandate fails. We capture the failure reason, customer profile, and payment history instantly.',
  },
  {
    number: '02',
    icon: Zap,
    title: 'Recovery Activates',
    description: 'Our AI selects the optimal recovery sequence based on failure type, customer behaviour, and SA salary timing. Messages go out via WhatsApp, Email, and SMS — automatically personalised.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Revenue Restored',
    description: 'Customers update payment details or re-authenticate DebiCheck mandates through our secure portal. The payment retries automatically, and your revenue is recovered.',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-28 lg:py-36 px-6 bg-white">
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
          How It Works
        </motion.span>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="text-center text-[32px] md:text-[44px] font-bold text-[var(--carbon)] tracking-[-0.025em] mb-16"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          From failure to recovered. In minutes.
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line - Desktop only */}
          <motion.div
            variants={drawLine}
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-[var(--azure)] -translate-x-1/2 origin-top"
          />

          {/* Steps */}
          <div className="flex flex-col gap-12 lg:gap-0">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isEven = i % 2 === 0

              return (
                <motion.div
                  key={i}
                  variants={stagger}
                  className={`relative lg:flex lg:items-center ${
                    isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Content Card */}
                  <motion.div
                    variants={fadeUp}
                    className={`flex-1 ${isEven ? 'lg:pr-16' : 'lg:pl-16'}`}
                  >
                    <div className={`${isEven ? 'lg:ml-auto' : 'lg:mr-auto'} max-w-[440px]`}>
                      <div className="bg-[var(--surface)] border border-[var(--surface-2)] rounded-[20px] p-8 hover:border-[rgba(58,134,255,0.3)] hover:shadow-[0_0_0_1px_rgba(58,134,255,0.1),0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-300">
                        {/* Step Number */}
                        <span
                          className="text-[13px] font-medium tracking-[0.06em] uppercase text-[var(--azure)] mb-3 block"
                          style={{ fontFamily: 'var(--font-inter)' }}
                        >
                          Step {step.number}
                        </span>

                        {/* Icon + Title */}
                        <div className="flex items-center gap-3 mb-3">
                          <Icon className="w-6 h-6 text-[var(--azure)]" />
                          <h3
                            className="text-2xl font-semibold text-[var(--carbon)] tracking-[-0.01em]"
                            style={{ fontFamily: 'var(--font-inter)' }}
                          >
                            {step.title}
                          </h3>
                        </div>

                        {/* Description */}
                        <p
                          className="text-base text-[var(--carbon-60)] leading-relaxed"
                          style={{ fontFamily: 'Satoshi, sans-serif' }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Center Node - Desktop */}
                  <motion.div
                    variants={scaleIn}
                    className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-10 h-10 bg-[var(--azure)] rounded-full items-center justify-center z-10"
                    style={{ boxShadow: '0 0 0 6px var(--azure-dim)' }}
                  >
                    <span
                      className="text-sm font-bold text-white"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {i + 1}
                    </span>
                  </motion.div>

                  {/* Empty space for the other side */}
                  <div className="hidden lg:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
