'use client'

import { motion } from 'framer-motion'
import { fadeUp, stagger } from '@/lib/animations'
import { Check } from 'lucide-react'

const plans = [
  {
    name: 'Starter',
    badge: 'For Early-Stage',
    price: 'R 0',
    period: '/month',
    performanceFee: '+ 25% of recovered revenue',
    features: [
      'Up to R 50k recovered/month',
      'Email recovery sequences',
      'Basic retry logic',
      'PayFast integration',
      'Email support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Growth',
    badge: 'Most Popular',
    price: 'R 1,999',
    period: '/month',
    performanceFee: '+ 15% of recovered revenue',
    features: [
      'Up to R 500k recovered/month',
      'WhatsApp + Email + SMS',
      'DebiCheck re-authentication',
      'SA salary timing optimisation',
      'Peach & PayFast native',
      'Priority support',
    ],
    cta: 'Get Started',
    popular: true,
  },
  {
    name: 'Scale',
    badge: 'Enterprise',
    price: 'R 4,999',
    period: '/month',
    performanceFee: '+ 10% of recovered revenue',
    features: [
      'Unlimited recovery volume',
      'Custom recovery sequences',
      'Dedicated success manager',
      'Custom integrations',
      'SLA guarantee',
      'White-label option',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="py-28 lg:py-36 px-6 bg-white">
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
          Pricing
        </motion.span>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="text-center text-[32px] md:text-[44px] font-bold text-[var(--carbon)] tracking-[-0.025em] mb-4"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Pay nothing until we recover your revenue.
        </motion.h2>

        {/* Subtext */}
        <motion.p
          variants={fadeUp}
          className="text-center text-lg text-[var(--carbon-60)] max-w-[560px] mx-auto mb-12"
          style={{ fontFamily: 'Satoshi, sans-serif' }}
        >
          Performance-based pricing eliminates all risk. SaaS tiers unlock as you scale.
        </motion.p>

        {/* Pricing Cards */}
        <motion.div
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`relative rounded-2xl p-8 overflow-hidden ${
                plan.popular
                  ? 'border-[1.5px] border-[rgba(58,134,255,0.4)] scale-[1.02]'
                  : 'border-[1.5px] border-[var(--surface-2)]'
              } bg-white`}
              style={
                plan.popular
                  ? {
                      boxShadow:
                        'inset 0 0 60px rgba(58,134,255,0.06), 0 20px 40px rgba(0,0,0,0.08)',
                    }
                  : {}
              }
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-4 right-4">
                  <span
                    className="px-3 py-1 text-[11px] font-semibold text-white bg-[var(--azure)] rounded-full"
                    style={{ fontFamily: 'var(--font-inter)' }}
                  >
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <span
                className="text-[13px] font-medium tracking-[0.06em] uppercase text-[var(--carbon-60)] mb-2 block"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {plan.name}
              </span>

              {/* Price */}
              <div className="flex items-baseline gap-1 mb-1">
                <span
                  className="text-[52px] font-extrabold text-[var(--carbon)] tracking-[-0.03em]"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {plan.price}
                </span>
                <span
                  className="text-lg text-[var(--carbon-60)]"
                  style={{ fontFamily: 'Satoshi, sans-serif' }}
                >
                  {plan.period}
                </span>
              </div>

              {/* Performance Fee */}
              <span
                className="text-base font-medium text-[var(--carbon-60)] mb-6 block"
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              >
                {plan.performanceFee}
              </span>

              {/* Divider */}
              <div className="h-px bg-[var(--surface-2)] my-6" />

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-4 h-4 text-[var(--azure)] flex-shrink-0 mt-0.5" />
                    <span
                      className="text-[15px] text-[var(--carbon-60)]"
                      style={{ fontFamily: 'Satoshi, sans-serif' }}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="#waitlist"
                className={`block w-full py-4 text-center text-base font-semibold rounded-xl transition-all duration-200 ${
                  plan.popular
                    ? 'bg-[var(--carbon)] text-white hover:shadow-[0_0_0_3px_var(--neon-glow)]'
                    : 'border-[1.5px] border-[var(--carbon)] text-[var(--carbon)] hover:bg-[var(--surface)]'
                }`}
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Founding Client Banner */}
        <motion.div
          variants={fadeUp}
          className="mt-12 rounded-2xl p-8 flex flex-col lg:flex-row items-center justify-between gap-6"
          style={{
            background: 'linear-gradient(135deg, #0A0A0A 0%, #1a1a2e 100%)',
          }}
        >
          <div>
            <h3
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: 'var(--font-inter)' }}
            >
              First 10 clients: zero monthly fee.
            </h3>
            <p
              className="text-base text-white/60"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              Performance fee only. Founding pricing locked for life.
            </p>
          </div>
          <a
            href="#waitlist"
            className="flex-shrink-0 px-8 py-4 bg-[var(--azure)] text-white text-base font-semibold rounded-xl hover:shadow-[0_0_0_3px_var(--neon-glow)] transition-all duration-200"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            Join the Waitlist
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
