import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { SocialProofTicker } from '@/components/social-proof-ticker'
import { Problem } from '@/components/problem'
import { HowItWorks } from '@/components/how-it-works'
import { DebiCheckMoat } from '@/components/debicheck-moat'
import { Pricing } from '@/components/pricing'
import { Waitlist } from '@/components/waitlist'
import { BookDemo } from '@/components/book-demo'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <SocialProofTicker />
      <Problem />
      <HowItWorks />
      <DebiCheckMoat />
      <Pricing />
      <Waitlist />
      <BookDemo />
      <Footer />
    </main>
  )
}
