import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedBackground from './components/AnimatedBackground.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Curriculum from './components/Curriculum.jsx'
import Highlights from './components/Highlights.jsx'
import Admission from './components/Admission.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'

function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-ink flex items-center justify-center"
      exit={{ opacity: 0, transition: { duration: 0.6, delay: 0.1 } }}
    >
      <div className="flex items-end gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <motion.span
            key={i}
            className="w-2 sm:w-2.5 rounded-full bg-gradient-to-t from-signal to-amber"
            animate={{ height: ['12px', '48px', '12px'] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1100)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Preloader />}</AnimatePresence>
      <AnimatedBackground />
      <Navbar />
      <main className="relative">
        <Hero />
        <Marquee />
        <About />
        <Curriculum />
        <Highlights />
        <Admission />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
