import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import Cursor       from './components/Cursor.jsx'
import Navbar       from './components/Navbar.jsx'
import BackToTop    from './components/BackToTop.jsx'
import LoadingScreen from './sections/LoadingScreen.jsx'

import Hero       from './sections/Hero.jsx'
import About      from './sections/About.jsx'
import Skills     from './sections/Skills.jsx'
import Experience from './sections/Experience.jsx'
import Projects   from './sections/Projects.jsx'
import Education  from './sections/Education.jsx'
import Contact    from './sections/Contact.jsx'
import Footer     from './sections/Footer.jsx'

const Divider = () => (
  <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)' }} />
)

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <Cursor />
      <LoadingScreen onDone={() => setLoaded(true)} />

      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Navbar />

            <main>
              <Hero />
              <Divider />
              <About />
              <Divider />
              <Skills />
              <Divider />
              <Experience />
              <Divider />
              <Projects />
              <Divider />
              <Education />
              <Divider />
              <Contact />
            </main>

            <Footer />
            <BackToTop />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
