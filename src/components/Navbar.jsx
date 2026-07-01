import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#highlights', label: 'Why Us' },
  { href: '#admission', label: 'Admission' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Closes the mobile dropdown (if open) and then smooth-scrolls to the
  // target section. The small delay lets the dropdown's exit animation
  // finish first so the scroll calculation isn't racing the layout change.
  const goTo = (e, href) => {
    e.preventDefault()
    const id = href.replace('#', '')
    const wasOpen = open
    setOpen(false)
    const scroll = () => {
      const el = document.getElementById(id)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (wasOpen) {
      setTimeout(scroll, 280)
    } else {
      scroll()
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink/85 backdrop-blur-md border-b border-hairline' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <picture>
            <source srcSet="/assets/logo.webp" type="image/webp" />
            <img
              src="/assets/logo.png"
              alt="Audio Edge Academy"
              className="h-10 sm:h-12 w-10 sm:w-12 object-contain"
              width="48" height="48"
            />
          </picture>
          <span className="font-display text-lg sm:text-xl tracking-wide leading-none">
            AUDIO <span className="signal-text">EDGE</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 font-body text-sm uppercase tracking-wider text-smoke">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={(e) => goTo(e, l.href)} className="hover:text-signal transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#admission"
          onClick={(e) => goTo(e, '#admission')}
          className="hidden lg:inline-flex items-center font-body font-semibold text-sm uppercase tracking-wider bg-signal-gradient text-ink px-5 py-2.5 rounded-full hover:scale-105 transition-transform"
        >
          Book Your Seat
        </a>

        <button
          className="lg:hidden text-bone p-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="w-7 flex flex-col gap-1.5">
            <motion.span
              className="h-[2px] bg-signal block"
              animate={{ rotate: open ? 45 : 0, y: open ? 6 : 0 }}
            />
            <motion.span className="h-[2px] bg-signal block" animate={{ opacity: open ? 0 : 1 }} />
            <motion.span
              className="h-[2px] bg-signal block"
              animate={{ rotate: open ? -45 : 0, y: open ? -6 : 0 }}
            />
          </div>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-ink/95 backdrop-blur-md border-t border-hairline overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-6 gap-5 font-body uppercase tracking-wider text-smoke">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={(e) => goTo(e, l.href)} className="block hover:text-signal">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#admission"
                  onClick={(e) => goTo(e, '#admission')}
                  className="inline-flex items-center font-semibold bg-signal-gradient text-ink px-5 py-2.5 rounded-full"
                >
                  Book Your Seat
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
