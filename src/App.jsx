import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import SectionNav from './components/SectionNav'
import Loader from './components/Loader'
import Marquee from './components/Marquee'

function App() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <a href="#hero" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <SectionNav />
      <main id="main-content">
        <Hero />
        <Marquee text="Android • Kotlin • Jetpack Compose • 10M+ Downloads • Play Store • Android • Kotlin •" />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
