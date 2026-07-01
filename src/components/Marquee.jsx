const ITEMS = [
  'LIVE SOUND ENGINEERING',
  'FOH MIXING',
  'RF COORDINATION',
  'SYSTEM ENGINEERING',
  'STUDIO RECORDING',
  'MIXING & MASTERING',
]

export default function Marquee() {
  const track = [...ITEMS, ...ITEMS]
  return (
    <div className="relative border-y border-hairline bg-panel/40 py-4 overflow-hidden -rotate-1 my-2">
      <div className="flex w-max animate-drift">
        {track.map((item, i) => (
          <span key={i} className="flex items-center shrink-0">
            <span className="font-display text-xl sm:text-2xl px-6 text-bone/90 whitespace-nowrap">
              {item}
            </span>
            <span className="text-signal text-xl">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
