const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#curriculum', label: 'Curriculum' },
  { href: '#highlights', label: 'Why Us' },
  { href: '#admission', label: 'Admission' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-hairline pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row justify-between gap-10 pb-10">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-3 mb-4">
              <picture>
              <source srcSet="/assets/logo.webp" type="image/webp" />
              <img src="/assets/logo.png" alt="Audio Edge Academy" className="h-10 w-10 object-contain" width="40" height="40" loading="lazy" />
            </picture>
              <span className="font-display text-lg">
                AUDIO <span className="signal-text">EDGE</span>
              </span>
            </a>
            <p className="text-smoke text-sm leading-relaxed">
              Shape Your Sound Future. Professional training in live sound,
              FOH mixing, RF coordination, system engineering, studio
              recording and mixing &amp; mastering — Cuttack, Odisha.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-smoke mb-4">
                Navigate
              </p>
              <ul className="space-y-2.5">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-bone/90 hover:text-signal transition-colors text-sm">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-smoke mb-4">
                Reach us
              </p>
              <ul className="space-y-2.5 text-sm text-bone/90">
                <li>8598048363</li>
                <li>9938120820</li>
                <li>audioedgeacademy@gmail.com</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-hairline pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-smoke font-mono">
          <p>© {new Date().getFullYear()} Audio Edge Academy. All rights reserved.</p>
          <p>Learn. Practice. Perform.</p>
        </div>
      </div>
    </footer>
  )
}
