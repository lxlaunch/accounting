import Navigation from '@/components/Navigation'
import Hero from '@/components/sections/Hero'
import Problem from '@/components/sections/Problem'
import Services from '@/components/sections/Services'
import HowItWorks from '@/components/sections/HowItWorks'
import About from '@/components/sections/About'
import FAQ from '@/components/sections/FAQ'
import CTA from '@/components/sections/CTA'
import Footer from '@/components/Footer'
import MemberBanner from '@/components/MemberBanner'

export default function Home() {
  return (
    <>
      <MemberBanner />
      <Navigation />
      <main>
        <Hero />
        <Problem />
        <Services />
        <HowItWorks />
        <About />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
