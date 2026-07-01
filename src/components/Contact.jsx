import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Instagram } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 sm:py-36 scroll-mt-20 sm:scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-signal mb-4">
            Get in touch
          </p>
          <h2 className="font-display text-4xl sm:text-5xl text-bone mb-6">
            Let's talk <span className="signal-text">sound</span>
          </h2>
          <p className="text-smoke mb-10 max-w-md">
            Questions about the curriculum, fee, or whether this batch is right
            for you? Reach out — we reply fast.
          </p>

          <div className="space-y-6">
            <a
              href="tel:+918598048363"
              className="flex items-center gap-4 group"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-full border border-hairline text-signal group-hover:bg-signal group-hover:text-ink transition-colors">
                <Phone size={18} />
              </span>
              <span>
                <p className="font-mono text-[11px] uppercase tracking-widest text-smoke">
                  Call us
                </p>
                <p className="text-bone font-medium">8598048363 · 9938120820</p>
              </span>
            </a>

            <a
              href="https://www.instagram.com/audioedgeacademy?igsh=Ymt4YXlwNGJ4Mmkx"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-full border border-hairline text-signal group-hover:bg-signal group-hover:text-ink transition-colors">
                <Instagram size={18} />
              </span>

              <span>
                <p className="font-mono text-[11px] uppercase tracking-widest text-smoke">
                  Instagram
                </p>
                <p className="text-bone font-medium">@audioedgeacademy</p>
              </span>
            </a>

            <a
              href="mailto:audioedgeacademy@gmail.com"
              className="flex items-center gap-4 group"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-full border border-hairline text-signal group-hover:bg-signal group-hover:text-ink transition-colors">
                <Mail size={18} />
              </span>
              <span>
                <p className="font-mono text-[11px] uppercase tracking-widest text-smoke">
                  Email
                </p>
                <p className="text-bone font-medium">
                  audioedgeacademy@gmail.com
                </p>
              </span>
            </a>

            <div className="flex items-center gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-full border border-hairline text-signal shrink-0">
                <MapPin size={18} />
              </span>
              <span>
                <p className="font-mono text-[11px] uppercase tracking-widest text-smoke">
                  Studio
                </p>
                <p className="text-bone font-medium">
                  CDA Sector 9, 2nd Floor, near Central Bank of India,
                  <br /> Cuttack, Odisha – 753014
                </p>
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-[1.75rem] overflow-hidden border border-hairline min-h-[320px]"
        >
          <iframe
            title="Audio Edge Academy location"
            className="w-full h-full min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=CDA+Sector+9+Cuttack+Odisha+753014&output=embed"
          />
        </motion.div>
      </div>
    </section>
  );
}
