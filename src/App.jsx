import { useState, useEffect } from 'react'
import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import LogoStrip    from './components/LogoStrip'
import Stats        from './components/Stats'
import Benefits     from './components/Benefits'
import Features     from './components/Features'
import HowItWorks   from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Waitlist     from './components/Waitlist'
import Pricing      from './components/Pricing'
import FAQ          from './components/FAQ'
import Footer       from './components/Footer'
import BackToTop    from './components/BackToTop'

export default function App() {
  const [dark, setDark] = useState(() => {
    // Persiste preferencia del usuario
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('flowly-theme')
      if (saved) return saved === 'dark'
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
      localStorage.setItem('flowly-theme', 'dark')
    } else {
      root.classList.remove('dark')
      localStorage.setItem('flowly-theme', 'light')
    }
  }, [dark])

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--color-bg)' }}>
      <Navbar dark={dark} setDark={setDark} />
      <Hero />
      <LogoStrip />
      <Stats />
      <Benefits />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Waitlist />
      <Pricing />
      <FAQ />
      <Footer />
      <BackToTop />
    </div>
  )
}
