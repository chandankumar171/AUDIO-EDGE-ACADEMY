import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative rounded-[1.75rem] overflow-hidden border border-hairline">
            <picture>
              <source srcSet="/assets/hero-poster.webp" type="image/webp" />
              <img
                src="/assets/hero-poster.png"
                alt="An Audio Edge Academy engineer at a live sound mixing console"
                className="w-full h-[420px] sm:h-[520px] object-cover object-top"
                loading="lazy"
                decoding="async"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
          </div>
          <motion.div
            className="absolute -bottom-6 -right-4 sm:-right-8 bg-panel border border-hairline rounded-2xl px-6 py-5 shadow-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <p className="font-display text-3xl signal-text leading-none">5</p>
            <p className="font-mono text-[11px] uppercase tracking-widest text-smoke mt-1">
              Days · Hands-On
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-signal mb-4">
            Who we are
          </p>
          <h2 className="font-display text-4xl sm:text-5xl leading-[1.02] text-bone mb-6">
            Sound is <span className="signal-text">everything</span> —
            <br /> we teach it like it is.
          </h2>
          <p className="text-smoke text-base sm:text-lg leading-relaxed mb-5">
            Audio Edge Academy was built for people who want to actually run a desk,
            not just watch tutorials. We train engineers in the gear, the
            workflow, and the on-the-job instincts that separate a hobbyist from
            someone a venue trusts with the show.
          </p>
          <p className="text-smoke text-base sm:text-lg leading-relaxed">
            Small batches, real consoles, practical sessions and direct guidance
            from people with industry experience — based in CDA Sector&nbsp;9,
            Cuttack.
          </p>

          <div className="mt-9 grid grid-cols-3 gap-4 sm:gap-6 border-t border-hairline pt-7">
            {[
              ['10 AM–5 PM', 'Daily schedule'],
              ['₹10,000', 'Full 5-day fee'],
              ['Limited', 'Seats per batch'],
            ].map(([big, small]) => (
              <div key={small}>
                <p className="font-display text-xl sm:text-2xl text-bone">{big}</p>
                <p className="font-mono text-[10px] sm:text-xs uppercase tracking-wider text-smoke mt-1">
                  {small}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
