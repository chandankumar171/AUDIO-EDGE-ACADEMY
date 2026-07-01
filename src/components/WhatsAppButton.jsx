import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WHATSAPP_LINK =
  'https://wa.me/918598048363?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Audio%20Edge%20Academy.'

export default function WhatsAppButton() {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 flex items-center gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            className="hidden sm:block bg-panel border border-hairline text-bone text-sm font-medium px-4 py-2 rounded-full whitespace-nowrap shadow-xl"
          >
            Message us on WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Audio Edge Academy on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] shadow-2xl"
      >
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-60 animate-pulseRing" />
        <svg viewBox="0 0 32 32" className="relative w-7 h-7 sm:w-8 sm:h-8" fill="#0A0A0C">
          <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.358.99-.945.99-1.49 0-.143-.73-2.09-.832-2.376-.143-.397-.214-.397-.575-.397-.272 0-.516-.043-.788-.043-.272 0-.486.115-.658.32-.61.713-.917 1.483-.917 2.405 0 .172.014.343.043.5.215 1.246 1.075 2.477 1.969 3.43 1.246 1.318 2.835 2.36 4.566 2.892.358.115.674.187 1.046.187.917 0 1.876-.42 2.166-1.318a1.5 1.5 0 0 0 .043-.428c0-.286-.043-.328-.286-.443-.358-.172-2.123-.945-2.452-.945Zm-3.13 8.07c-1.504 0-3.014-.444-4.293-1.218l-.315-.187-3.337.873.89-3.244-.215-.328a8.99 8.99 0 0 1-1.36-4.808c0-4.967 4.05-9.012 9.013-9.012 2.4 0 4.66.94 6.35 2.63a8.97 8.97 0 0 1 2.65 6.397c-.014 4.967-4.064 8.897-9.383 8.897Zm7.654-16.59A10.93 10.93 0 0 0 16.022 5.5C9.876 5.5 4.86 10.516 4.86 16.66c0 1.927.5 3.81 1.46 5.464L4.5 27.5l5.522-1.447a10.98 10.98 0 0 0 5.97 1.747h.005c6.146 0 11.034-5.016 11.034-11.16a11.04 11.04 0 0 0-3.396-7.965Z" />
        </svg>
      </a>
    </motion.div>
  )
}
