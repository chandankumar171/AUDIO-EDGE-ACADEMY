import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Generates a deterministic-ish set of bar heights/durations so the
// equalizer feels alive without being random-jittery on every render.
function useBars(count, seed = 1) {
  return useMemo(() => {
    const bars = []
    for (let i = 0; i < count; i++) {
      const n = (i + 1) * seed
      const min = 8 + ((n * 7) % 18)
      const max = 35 + ((n * 13) % 55)
      const duration = 1.4 + ((n * 5) % 18) / 10
      bars.push({ min, max, duration, delay: (n % 10) / 10 })
    }
    return bars
  }, [count, seed])
}

function EqualizerRow({ count, seed, opacity, className }) {
  const bars = useBars(count, seed)
  return (
    <div className={`flex items-end gap-[3px] sm:gap-1 ${className}`} style={{ opacity }}>
      {bars.map((b, i) => (
        <motion.span
          key={i}
          className="w-[3px] sm:w-1.5 rounded-full bg-gradient-to-t from-signal to-amber"
          initial={{ height: b.min }}
          animate={{ height: [b.min, b.max, b.min * 1.4, b.max * 0.6, b.min] }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

function WaveLine({ top, opacity, duration, flip }) {
  return (
    <div
      className="absolute left-0 w-[200%] pointer-events-none"
      style={{ top, opacity, transform: flip ? 'scaleY(-1)' : undefined }}
    >
      <motion.svg
        viewBox="0 0 1600 120"
        className="w-full h-16 sm:h-24"
        preserveAspectRatio="none"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        <path
          d="M0,60 C50,10 100,110 150,60 C200,10 250,110 300,60 C350,10 400,110 450,60 C500,10 550,110 600,60 C650,10 700,110 750,60 C800,10 850,110 900,60 C950,10 1000,110 1050,60 C1100,10 1150,110 1200,60 C1250,10 1300,110 1350,60 C1400,10 1450,110 1500,60 C1550,10 1600,110 1650,60"
          fill="none"
          stroke="url(#waveGrad)"
          strokeWidth="2"
        />
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E8B23D" />
            <stop offset="50%" stopColor="#F4A21E" />
            <stop offset="100%" stopColor="#E8B23D" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  )
}

function FloatingNote({ left, delay, duration, size, char }) {
  return (
    <motion.span
      className="absolute font-display select-none"
      style={{ left, bottom: '-5%', fontSize: size, color: '#E8B23D' }}
      initial={{ opacity: 0, y: 0, rotate: -8 }}
      animate={{ opacity: [0, 0.35, 0.35, 0], y: -900, rotate: 8 }}
      transition={{ duration, delay, repeat: Infinity, ease: 'linear' }}
    >
      {char}
    </motion.span>
  )
}

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-ink" aria-hidden="true">
      {/* base vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(232,178,61,0.10),transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_85%,rgba(232,178,61,0.06),transparent_45%)]" />

      {/* drifting waveform threads */}
      <WaveLine top="12%" opacity={0.12} duration={26} />
      <WaveLine top="38%" opacity={0.07} duration={34} flip />
      <WaveLine top="64%" opacity={0.1} duration={22} />
      <WaveLine top="88%" opacity={0.06} duration={30} flip />

      {/* ambient equalizer clusters — visible on all screen sizes, tucked to the
          edges so center stays clear for content; smaller + lower opacity on mobile */}
      <div className="absolute top-[28%] -left-2 sm:left-2">
        <EqualizerRow count={7} seed={3} opacity={0.22} className="h-16 sm:h-24" />
      </div>
      <div className="absolute top-[18%] -right-2 sm:right-3">
        <EqualizerRow count={7} seed={5} opacity={0.22} className="h-20 sm:h-28" />
      </div>
      <div className="absolute bottom-24 sm:bottom-10 left-1/4">
        <EqualizerRow count={10} seed={2} opacity={0.16} className="h-10 sm:h-16" />
      </div>
      <div className="absolute bottom-40 right-4 sm:hidden">
        <EqualizerRow count={6} seed={7} opacity={0.18} className="h-12" />
      </div>

      {/* floating musical notes drifting upward */}
      <FloatingNote left="8%" delay={0} duration={22} size="2rem" char="♪" />
      <FloatingNote left="22%" delay={6} duration={28} size="1.4rem" char="♫" />
      <FloatingNote left="68%" delay={3} duration={24} size="1.8rem" char="♬" />
      <FloatingNote left="85%" delay={9} duration={30} size="1.3rem" char="♪" />
      <FloatingNote left="45%" delay={14} duration={26} size="1.6rem" char="♩" />

      {/* fine grain texture so the black never feels flat/dead */}
      <div
        className="absolute inset-0 opacity-[0.035] mix-blend-screen"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2740%27 height=%2740%27%3E%3Cfilter id=%27n%27%3E%3CfeTurbulence type=%27fractalNoise%27 baseFrequency=%270.9%27/%3E%3C/filter%3E%3Crect width=%2740%27 height=%2740%27 filter=%27url(%23n)%27 opacity=%270.6%27/%3E%3C/svg%3E")',
        }}
      />
    </div>
  )
}
