import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from './Hero/Hero.jsx'
import About from './About/About.jsx'
import Facilities from './Facilities/Facilities.jsx'
import Services from './Services/Services.jsx'
import Pricing from './Pricing/Pricing.jsx'

function Home() {
  const location = useLocation()

  useEffect(() => {
    if (!location.hash) {
      return
    }

    const target = document.getElementById(location.hash.slice(1))
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [location.hash, location.key])

  return (
    <>
      <Hero />
      <About />
      <Facilities />
      <Services />
      <Pricing />
    </>
  )
}

export default Home