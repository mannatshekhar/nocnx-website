import { useEffect } from 'react'
import Hero from '../sections/Hero'
import Marquee from '../sections/Marquee'
import About from '../sections/About'
import Solutions from '../sections/Solutions'
import EngineeringRD from '../sections/EngineeringRD'
import Industries from '../sections/Industries'
import Stats from '../sections/Stats'
import SuccessStories from '../sections/SuccessStories'
import Software from '../sections/Software'
import AISection from "../sections/AISection";
import IoT from '../sections/IoT'
import Cloud from '../sections/Cloud'
import CTABand from '../sections/CTABand'
import Contact from '../sections/Contact'

export default function Home() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('up')
        }),
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Solutions />
      <EngineeringRD />
      <Industries />
      <Stats />
      <SuccessStories />
      <Software />
      <AISection />
      <IoT />
      <Cloud />
      <CTABand />
      <Contact />
    </>
  )
}