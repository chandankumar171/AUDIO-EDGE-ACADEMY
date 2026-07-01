# Audio Edge Academy — Website

A full production React (Vite) website for Audio Edge Academy, built with
Tailwind CSS and Framer Motion. Sound-themed throughout: a live equalizer in
the hero, drifting waveform lines and floating notes in the background, a
scrolling topics marquee, and a 5‑day curriculum laid out as a signal path —
no generic boxed grids.

## What's inside

- **Hero** — animated headline, live "VU meter" panel, batch/fee/time badges
- **Marquee** — infinite scrolling strip of the six core training topics
- **About** — "Sound is everything" intro with your poster photo
- **Curriculum** — the 5-day breakdown as an animated signal-path timeline
- **Highlights** — why-train-here list (no card grid, just clean icon rows)
- **Admission** — batch dates, fee, location + a quick enroll form that opens
  WhatsApp with the visitor's name/phone pre-filled
- **Contact** — phone, email, address + embedded map
- **Floating WhatsApp button** — bottom-right, pulsing, opens a chat with a
  pre-filled message
- **Animated background** — fixed equalizer bars, drifting waveform SVG
  lines and floating musical notes behind every section, fully responsive

## Run it locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static `dist/` folder you can upload to any static host
(Netlify, Vercel, GitHub Pages, your own server, etc.).

## Editing content

- **Logo / poster images** — replace the files in `public/assets/` (keep the
  same filenames, or update the `src` paths in the components).
- **WhatsApp number** — search for `918598048363` across `src/components/`
  and replace with your number in international format (no `+` or spaces).
- **Batch dates / fee / curriculum text** — edit `src/components/Hero.jsx`,
  `src/components/Curriculum.jsx` and `src/components/Admission.jsx`.
- **Colors** — all brand colors live in `tailwind.config.js` under
  `theme.extend.colors` (`signal`, `amber`, `ink`, `panel`, `bone`, `smoke`).
- **Fonts** — Anton (display), Work Sans (body) and JetBrains Mono (data/labels)
  are loaded via Google Fonts in `src/index.css`.

## Notes

- The map embed in `Contact.jsx` uses a generic Google Maps query for the
  CDA Sector 9, Cuttack address — swap in your exact Place ID/embed link for
  a pinpoint marker if you have one.
- Motion respects `prefers-reduced-motion` automatically.
