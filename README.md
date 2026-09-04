# Josephine Acquaye — Portfolio

Personal portfolio for Josephine Naa Adorkor Acquaye, Full-Stack Developer & UI/UX Designer.
Built with React 19, Vite and Tailwind CSS v4.

## Design language

Dark editorial layout — near-black `#111111` ground, white text in three opacity tiers
(100% / 75% / 55%), hairline rules instead of cards, oversized display type with tight
negative tracking, parenthetical section labels `(Selected work)`, slashed notes
`/From zero to one/`, zero-padded index numbers, and scrolling marquee bands.

Accent colour: **`#722F99`** (`--color-primary`), used for the CTA pill, numerals,
active nav state and hover transitions.

Typeface: **Inter Tight** — a neo-grotesque substitute for PP Neue Montreal.

## Structure

| Section | Component | Content source |
| --- | --- | --- |
| Hero | `sections/Hero.jsx` | `utils/constants.js` |
| By the numbers | `sections/Metrics.jsx` | `utils/constants.js` → `METRICS` |
| Selected work | `sections/Work.jsx` | `data/projects.js` |
| Point of view | `sections/Statement.jsx` | `data/approach.js` → `principles` |
| Experience | `sections/Experience.jsx` | `data/experience.js` |
| Stack | `sections/Stack.jsx` | `data/stack.js` |
| How I work | `sections/Approach.jsx` | `data/approach.js` |
| Education | `sections/Education.jsx` | `data/education.js` |
| Contact | `sections/Contact.jsx` | `utils/constants.js` |

All copy lives in `src/data/` and `src/utils/constants.js` — edit those to update the
site; the components take no hard-coded content.

## Shared pieces

- `ui/Section.jsx` — vertical rhythm and page gutter
- `ui/SectionHeading.jsx` — eyebrow + slashed note + display heading
- `ui/Marquee.jsx` — seamless scrolling band
- `ui/RotatingBadge.jsx` — circular SVG text CTA
- `animations/Reveal.jsx` — IntersectionObserver scroll reveal
- `hooks/useScrollSpy.js` — active-section tracking and smooth scroll

Motion is disabled under `prefers-reduced-motion`.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
npm run lint
```

## Assets

- `public/resume.pdf` — the CV served by the "Download CV" links
- `public/dev-portrait.png` — hero image
- `public/images/projects/` — project imagery
