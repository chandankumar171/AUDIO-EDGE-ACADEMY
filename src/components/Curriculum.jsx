import { motion } from 'framer-motion'

const DAYS = [
  {
    day: '01',
    title: 'Basics of Sound',
    desc: 'Fundamentals of sound, waveforms, decibels, frequency and how the ear actually perceives it all.',
  },
  {
    day: '02',
    title: 'Loudspeaker & Microphone',
    desc: 'Types, working principles and real-world application of speakers and mics on a live stage.',
  },
  {
    day: '03',
    title: 'Crossover',
    desc: 'Filters, frequency division and crossover basics — how a signal is split across drivers.',
  },
  {
    day: '04',
    title: 'Cables & Connectors',
    desc: 'Every cable and connector you will touch on a gig, and how to use each one properly.',
  },
  {
    day: '05',
    title: 'Digital Console',
    desc: 'An introduction to digital consoles — controls, routing and everyday workflow.',
  },
]

export default function Curriculum() {
  return (
    <section id="curriculum" className="relative py-28 sm:py-36 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-16 sm:mb-20">
          <p className="font-mono text-xs uppercase tracking-widest text-signal mb-4">
            5 Days · 5 Core Topics · 1 Solid Foundation
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-bone">
            Basics &amp; Fundamentals of <span className="signal-text">Live Sound</span>
          </h2>
          <p className="text-smoke mt-4 max-w-xl mx-auto">
            Learn the basics. Build the foundation. Sound like a pro — one
            signal chain, traced day by day.
          </p>
        </div>

        <div className="relative">
          {/* the signal path running through every day */}
          <div className="absolute left-[27px] sm:left-1/2 top-0 bottom-0 w-px bg-hairline sm:-translate-x-1/2" />
          <motion.div
            className="absolute left-[27px] sm:left-1/2 top-0 w-px bg-signal-gradient sm:-translate-x-1/2 origin-top"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            style={{ height: '100%' }}
          />

          <ul className="space-y-12 sm:space-y-0">
            {DAYS.map((d, i) => {
              const fromLeft = i % 2 === 0
              return (
                <motion.li
                  key={d.day}
                  initial={{ opacity: 0, x: fromLeft ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative sm:grid sm:grid-cols-2 sm:gap-12 sm:py-10"
                >
                  <span className="absolute left-[27px] sm:left-1/2 top-1 sm:top-1/2 -translate-x-1/2 sm:-translate-y-1/2 w-3.5 h-3.5 rounded-full bg-ink border-2 border-signal z-10" />

                  <div
                    className={`pl-14 sm:pl-0 ${
                      fromLeft ? 'sm:col-start-1 sm:text-right sm:pr-12' : 'sm:col-start-2 sm:pl-12'
                    }`}
                  >
                    <p className="font-mono text-signal text-sm tracking-widest mb-1">
                      DAY {d.day}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl text-bone mb-2">
                      {d.title}
                    </h3>
                    <p className="text-smoke leading-relaxed max-w-sm sm:ml-auto sm:[direction:ltr]">
                      {d.desc}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </ul>
        </div>

        <div className="mt-16 border-t border-hairline pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-wider text-smoke">
            Certificate of Participation · Beginner Friendly · Live Demonstrations
          </p>
          <a
            href="#admission"
            className="inline-flex items-center gap-2 text-signal font-semibold uppercase tracking-wide text-sm hover:gap-3 transition-all"
          >
            See batch details <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
