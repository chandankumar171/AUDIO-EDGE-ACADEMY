import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Clock, IndianRupee } from 'lucide-react'

const INFO = [
  { icon: Calendar, label: 'Batch dates', value: '1st – 5th July' },
  { icon: Clock, label: 'Daily timing', value: '10:00 AM – 5:00 PM' },
  { icon: IndianRupee, label: 'Course fee', value: '₹10,000 / complete 5 days' },
  { icon: MapPin, label: 'Location', value: 'CDA Sector 9, 2nd Floor, near Central Bank of India, Cuttack, Odisha – 753014' },
]

export default function Admission() {
  const [form, setForm] = useState({ name: '', phone: '' })

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hi, I'd like to book a seat in the Live Sound batch (1st–5th July).%0AName: ${encodeURIComponent(
      form.name || '-'
    )}%0APhone: ${encodeURIComponent(form.phone || '-')}`
    window.open(`https://wa.me/918598048363?text=${msg}`, '_blank')
  }

  return (
    <section id="admission" className="relative py-28 sm:py-36 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-[2rem] border border-hairline bg-panel/50 backdrop-blur-sm p-8 sm:p-14 grid lg:grid-cols-[1fr_auto_0.85fr] gap-10 lg:gap-14 relative overflow-hidden">
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-signal/10 rounded-full blur-3xl" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-signal-gradient text-ink font-display text-sm px-4 py-1.5 rounded-full mb-6 -rotate-2">
              ADMISSIONS OPEN
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-bone mb-4 leading-tight">
              Limited seats.
              <br />
              Don't miss this batch.
            </h2>
            <p className="text-smoke mb-8">
              Book your seat now — seats fill up fast each batch and we keep
              numbers small on purpose, for proper hands-on time.
            </p>

            <ul className="space-y-5">
              {INFO.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full border border-hairline text-signal shrink-0 mt-0.5">
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-smoke">
                        {item.label}
                      </p>
                      <p className="text-bone font-medium">{item.value}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          <div className="hidden lg:block w-px bg-hairline" />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col"
          >
            <p className="font-mono text-xs uppercase tracking-widest text-smoke mb-1">
              Quick enroll
            </p>
            <h3 className="font-display text-2xl text-bone mb-6">Reserve your seat</h3>

            <label className="block mb-4">
              <span className="block text-sm text-smoke mb-2">Your name</span>
              <input
                type="text"
                required
                value={form.name}
                onChange={update('name')}
                placeholder="Full name"
                className="w-full bg-transparent border-b border-hairline focus:border-signal outline-none py-2.5 text-bone placeholder:text-smoke/60 transition-colors"
              />
            </label>

            <label className="block mb-7">
              <span className="block text-sm text-smoke mb-2">Phone number</span>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={update('phone')}
                placeholder="10-digit mobile number"
                className="w-full bg-transparent border-b border-hairline focus:border-signal outline-none py-2.5 text-bone placeholder:text-smoke/60 transition-colors"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-signal-gradient text-ink font-bold uppercase tracking-wide text-sm px-7 py-3.5 rounded-full hover:shadow-[0_0_30px_rgba(232,178,61,0.4)] transition-shadow"
            >
              Send via WhatsApp
            </button>
            <p className="font-mono text-[11px] text-smoke mt-4 text-center">
              Opens WhatsApp with your details pre-filled — nothing is stored on this site.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
