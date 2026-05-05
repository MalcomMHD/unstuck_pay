import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700', '800']
})

export const metadata: Metadata = {
  title: 'Unstuck Payments — AI-Powered Failed Payment Recovery',
  description: 'Unstuck Payments recovers failed debit orders, DebiCheck mandates, and expired cards automatically via Email, WhatsApp, and SMS. You pay only when we succeed.',
  keywords: ['payment recovery', 'failed payments', 'DebiCheck', 'South Africa', 'SaaS', 'subscription billing'],
  authors: [{ name: 'Unstuck Payments' }],
  openGraph: {
    title: 'Unstuck Payments — AI-Powered Failed Payment Recovery',
    description: 'Stop losing revenue to failed payments. Recover failed debit orders, DebiCheck mandates, and expired cards automatically.',
    type: 'website',
    locale: 'en_ZA',
    siteName: 'Unstuck Payments',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unstuck Payments — AI-Powered Failed Payment Recovery',
    description: 'Stop losing revenue to failed payments. Recover failed debit orders, DebiCheck mandates, and expired cards automatically.',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
