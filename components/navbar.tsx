'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Why SA', href: '#why-sa' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled
            ? 'backdrop-blur-xl bg-white/82 border-b border-black/[0.06]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[var(--azure)] rounded-sm" />
              <span className="font-bold text-lg text-[var(--carbon)]" style={{ fontFamily: 'var(--font-inter)' }}>
                Unstuck Payments
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[15px] font-medium text-[var(--carbon-60)] hover:text-[var(--carbon)] transition-colors duration-200"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#"
                className="text-[15px] font-medium text-[var(--carbon-60)] hover:text-[var(--carbon)] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Log in
              </a>
              <a
                href="#waitlist"
                className="px-5 py-2.5 bg-[var(--carbon)] text-white text-[15px] font-semibold rounded-full hover:shadow-[0_0_0_3px_var(--neon-glow)] hover:scale-[1.02] transition-all duration-200"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Book a Demo
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[var(--carbon)]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-16 z-[99] lg:hidden bg-white border-b border-black/[0.06] shadow-lg"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-lg font-medium text-[var(--carbon)] py-2"
                  style={{ fontFamily: 'var(--font-inter)' }}
                >
                  {link.label}
                </a>
              ))}
              <hr className="border-[var(--surface-2)]" />
              <a
                href="#"
                className="text-lg font-medium text-[var(--carbon-60)] py-2"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Log in
              </a>
              <a
                href="#waitlist"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 px-5 py-3 bg-[var(--carbon)] text-white text-center text-base font-semibold rounded-xl"
                style={{ fontFamily: 'var(--font-inter)' }}
              >
                Book a Demo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
