import Navbar from './components/layout/Navbar'
import SkipLink from './components/layout/SkipLink'
import ScrollProgress from './components/layout/ScrollProgress'
import BackToTop from './components/layout/BackToTop'
import Hero from './components/sections/Hero'
import TrustBar from './components/sections/TrustBar'
import Features from './components/sections/Features'
import HowItWorks from './components/sections/HowItWorks'
import Benefits from './components/sections/Benefits'
import Rewards from './components/sections/Rewards'
import Testimonials from './components/sections/Testimonials'
import FAQ from './components/sections/FAQ'
import CTA from './components/sections/CTA'
import Footer from './components/layout/Footer'
import StructuredData from './components/seo/StructuredData'

export default function App() {
  return (
    <>
      <StructuredData />
      <div className="relative min-h-screen overflow-x-hidden bg-void">
        <div className="noise-overlay pointer-events-none fixed inset-0 z-[100] opacity-[0.22]" aria-hidden />
        <SkipLink />
        <ScrollProgress />
        <Navbar />
        <main id="main-content">
          <Hero />
          <TrustBar />
          <Features />
          <HowItWorks />
          <Benefits />
          <Rewards />
          <Testimonials />
          <FAQ />
          <CTA />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </>
  )
}
