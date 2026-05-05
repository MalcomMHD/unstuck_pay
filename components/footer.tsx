'use client'

import { motion } from 'framer-motion'
import { fadeIn } from '@/lib/animations'
import { Twitter, Linkedin, Github, Mail } from 'lucide-react'

const linkColumns = [
  {
    title: 'Product',
    links: [
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Integrations', href: '#' },
      { label: 'API Docs', href: '#' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'POPIA Compliance', href: '#' },
    ],
  },
]

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Mail, href: 'mailto:hello@unstuckpayments.co.za', label: 'Email' },
]

export function Footer() {
  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn}
      className="bg-[#0A0A0A] px-6 py-16"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Logo + Tagline */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 bg-[var(--azure)] rounded-sm" />
              <span
                className="font-bold text-lg text-white"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Unstuck Payments
              </span>
            </a>
            <p
              className="text-sm text-white/40 max-w-[260px]"
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              AI-powered payment recovery for South Africa.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social, i) => {
                const Icon = social.icon
                return (
                  <a
                    key={i}
                    href={social.href}
                    aria-label={social.label}
                    className="text-white/30 hover:text-white transition-colors duration-200"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Link Columns */}
          {linkColumns.map((column, i) => (
            <div key={i}>
              <h4
                className="text-[13px] font-semibold text-white/60 uppercase tracking-[0.06em] mb-4"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      className="text-sm text-white/40 hover:text-white/80 transition-colors duration-200"
                      style={{ fontFamily: 'var(--font-inter)' }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/[0.08] my-8" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-[13px] text-white/30 text-center md:text-left"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            © 2025 Unstuck Payments Pty Ltd · Cape Town, South Africa
          </p>
          <p
            className="text-[13px] text-white/30 text-center md:text-right"
            style={{ fontFamily: 'var(--font-inter)' }}
          >
            POPIA Compliant · hello@unstuckpayments.co.za
          </p>
        </div>
      </div>
    </motion.footer>
  )
}
