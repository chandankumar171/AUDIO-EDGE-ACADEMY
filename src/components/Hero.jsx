import { motion } from 'framer-motion'

const HEADLINE = 'SHAPE YOUR SOUND FUTURE'

function letterVariants(i) {
  return {
    hidden: { opacity: 0, y: 40, rotate: -4 },
    show: {
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { delay: 0.5 + i * 0.035, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  }
}

function HeroEqualizer() {
  const heights = [40, 70, 35, 90, 55, 75, 30, 95, 45, 65, 38, 80, 50, 28, 60]
  return (
    <div className="flex items-end justify-center gap-[3px] sm:gap-1.5 h-24 sm:h-32">
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="w-1.5 sm:w-2.5 rounded-full bg-gradient-to-t from-signal to-amber"
          style={{ height: `${h}%` }}
          animate={{ scaleY: [0.4, 1, 0.6, 1, 0.4] }}
          transition={{
            duration: 1 + (i % 5) * 0.18,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.06,
          }}
        />
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-28 sm:pt-24 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-[1.15fr_0.85fr] gap-12 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 border border-hairline rounded-full px-4 py-1.5 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-signal opacity-75 animate-pulseRing" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-signal" />
            </span>
            <span className="font-mono text-xs uppercase tracking-widest text-smoke">
              Admissions Open · Batch 01–05 July
            </span>
          </motion.div>

          <h1 className="font-display leading-[0.95] text-[13vw] sm:text-6xl lg:text-7xl xl:text-[5.2rem] flex flex-wrap">
            {HEADLINE.split('').map((ch, i) => (
              <motion.span
                key={i}
                variants={letterVariants(i)}
                initial="hidden"
                animate="show"
                className={ch === ' ' ? 'w-3 sm:w-5' : i > 12 ? 'signal-text' : 'text-bone'}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-6 max-w-lg text-smoke text-base sm:text-lg leading-relaxed"
          >
            Hands-on training in live sound engineering, FOH mixing, RF coordination,
            system engineering, studio recording and mixing &amp; mastering — taught by
            people who've actually run the desk. Cuttack, Odisha.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#admission"
              className="group inline-flex items-center gap-2 bg-signal-gradient text-ink font-body font-bold uppercase tracking-wide text-sm px-7 py-3.5 rounded-full hover:shadow-[0_0_30px_rgba(232,178,61,0.4)] transition-shadow"
            >
              Book Your Seat
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </a>
            <a
              href="https://wa.me/918598048363?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20the%20Live%20Sound%20course%20at%20Audio%20Edge%20Academy."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-hairline text-bone font-body font-semibold uppercase tracking-wide text-sm px-7 py-3.5 rounded-full hover:border-signal hover:text-signal transition-colors"
            >
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="mt-10 flex flex-wrap gap-x-10 gap-y-3 font-mono text-xs text-smoke uppercase tracking-wider"
          >
            <span>5 Days · 5 Core Topics</span>
            <span className="text-hairline">|</span>
            <span>10:00 AM – 5:00 PM</span>
            <span className="text-hairline">|</span>
            <span>₹10,000 Complete Course</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <div className="relative rounded-[2rem] border border-hairline bg-panel/60 backdrop-blur-sm p-8 sm:p-10 overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-signal/20 rounded-full blur-3xl" />
            <p className="font-mono text-xs uppercase tracking-widest text-smoke mb-6">
              Live input · channel 01
            </p>
            <HeroEqualizer />
            <div className="mt-8 flex items-center justify-between font-mono text-xs text-smoke">
              <span>-∞ dB</span>
              <span className="text-signal">0 dB</span>
              <span>+6 dB</span>
            </div>
            <div className="mt-8 pt-6 border-t border-hairline">
              <p className="font-display text-2xl text-bone">"SOUND IS EVERYTHING"</p>
              <p className="font-mono text-xs text-smoke mt-2 uppercase tracking-wider">
                — Audio Edge Academy
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
