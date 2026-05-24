import { useEffect, useState } from 'react'
import './index.css'
import HeroSection from './components/HeroSection'
import OverviewSection from './components/OverviewSection'
import RouteMap from './components/RouteMap'
import DaySection from './components/DaySection'
import TipsSection from './components/TipsSection'
import PackingSection from './components/PackingSection'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
import { days } from './data/days'

function App() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="relative min-h-screen">
      <div className="noise-overlay" />
      <Navigation scrollY={scrollY} />
      <HeroSection scrollY={scrollY} />
      <OverviewSection />
      <RouteMap />
      {/* All 7 days rendered inline — just scroll */}
      <section id="itinerary">
        {days.map((day, i) => (
          <DaySection key={day.day} day={day} index={i} isLast={i === days.length - 1} />
        ))}
      </section>
      <TipsSection />
      <PackingSection />
      <Footer />
    </div>
  )
}

export default App
