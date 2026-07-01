import { motion } from 'framer-motion'
import {
  GraduationCap,
  Users,
  Activity,
  Target,
  Mic2,
  Award,
  Sliders,
} from 'lucide-react'

const ITEMS = [
  { icon: GraduationCap, title: 'Learn from industry experience', desc: 'Trained by people who run real shows, not just slides.' },
  { icon: Users, title: 'Practical sessions', desc: 'Small batches built around hands-on time at the console.' },
  { icon: Activity, title: 'Real projects', desc: 'Work the kind of signal chains you will face on an actual gig.' },
  { icon: Target, title: 'Career guidance', desc: 'Direction on where to go next once the basics are solid.' },
  { icon: Mic2, title: 'Live demonstrations', desc: 'See the gear behave in real time, not just on a slide.' },
  { icon: Sliders, title: 'Beginner friendly', desc: 'No prior experience assumed — we build from the ground up.' },
  { icon: Award, title: 'Certificate of participation', desc: 'A record of the course, issued at the end of the batch.' },
]

export default function Highlights() {
  return (
    <section id="highlights" className="relative py-28 sm:py-36 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="mb-16 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-signal mb-4">
            Course Highlights
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-bone">
            Why train at <span className="signal-text">Audio Edge</span>
          </h2>
        </div>

        <div className="divide-y divide-hairline border-t border-b border-hairline">
          {ITEMS.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group flex items-center gap-5 sm:gap-8 py-6 sm:py-7"
              >
                <span className="font-mono text-xs sm:text-sm text-smoke w-7 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-hairline shrink-0 group-hover:border-signal group-hover:text-signal text-bone transition-colors">
                  <Icon size={20} strokeWidth={1.75} />
                </span>
                <div className="flex-1">
                  <h3 className="font-body font-semibold text-bone text-base sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="text-smoke text-sm sm:text-base mt-0.5">{item.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
