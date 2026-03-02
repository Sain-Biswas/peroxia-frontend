# Peroxia Technologies — Landing Page

A premium, animation-rich landing page for **Peroxia Technologies** built with Next.js 16, Tailwind CSS v4, Framer Motion, GSAP, and Lucide React. Features a fully responsive dark/light theme system with smooth transitions.

---

## ✨ Features

- **Dark / Light Mode** — persistent theme toggle with OS preference detection and `localStorage` save
- **10 Client Components** — Navbar, Hero, About, Services, Features, Methodology, Testimonials, CTA, Footer, ThemeProvider
- **Production-Quality Animations** — GSAP timeline for hero entrance, Framer Motion scroll-reveals, infinite CSS marquee
- **Glassmorphism UI** — frosted blur cards, gradient glow borders, animated gradient text
- **Fully Responsive** — mobile-first design scaling from 320px to 2560px+
- **Centered Layout** — Tailwind utility-based container (`max-w-7xl mx-auto`) with proper `@layer` cascade

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| **Next.js** | 16.1.6 | App Router, static generation |
| **React** | 19.2.3 | UI rendering |
| **Tailwind CSS** | v4 | Utility-first styling with `@theme inline` |
| **Framer Motion** | 12.34.4 | Scroll animations, hover states, stagger effects |
| **GSAP** | 3.14.2 | Hero entrance timeline sequencing |
| **Lucide React** | 0.576.0 | Consistent iconography |
| **TypeScript** | 5+ | Type safety |

---

## 📂 Project Structure

```
src/
├── app/
│   ├── globals.css            # Design system, tokens, keyframes, @layer base/components
│   ├── layout.tsx             # Root layout with Inter font, metadata, ThemeProvider
│   └── page.tsx               # Main page composing all sections
└── components/
    ├── ThemeProvider.tsx       # React context for light/dark mode + localStorage
    ├── Navbar.tsx              # Sticky navbar with glassmorphism + Sun/Moon toggle
    ├── Hero.tsx                # GSAP-animated hero with gradient orbs
    ├── About.tsx               # Company overview + animated metric cards
    ├── Services.tsx            # 4 service cards with glow-border hover
    ├── Features.tsx            # 8-feature responsive grid
    ├── Methodology.tsx         # 4-step process with watermark numbers
    ├── Testimonials.tsx        # Infinite marquee rows, hover-to-pause
    ├── CTASection.tsx          # Word-by-word animated heading + spinning rings
    └── Footer.tsx              # Multi-column links, social icons, back-to-top
```

---

## 🎨 Design System

### Theming

All colors are CSS custom properties scoped to `:root` (dark) and `[data-theme="light"]`. Tailwind reads them via `@theme inline`:

| Token | Dark | Light |
|---|---|---|
| `--bg-primary` | `#050510` | `#f8f9fc` |
| `--bg-card` | `#12122a` | `#ffffff` |
| `--text-primary` | `#f0f0f5` | `#0f172a` |
| `--accent` | `#3b82f6` | `#2563eb` |
| `--border` | `rgba(255,255,255,0.06)` | `rgba(0,0,0,0.08)` |

### CSS Architecture

Custom styles are organized into Tailwind v4's layer system to prevent cascade conflicts:

- **`@layer base`** — Global resets (`*`, `html`, `body`, scrollbar)
- **`@layer components`** — `.glass-card`, `.btn-primary`, `.btn-outline`, `.gradient-text`, `.marquee-*`, `.section-padding`
- **`@layer utilities`** (Tailwind built-in) — All Tailwind utility classes (`mx-auto`, `text-*`, etc.)

---

## 🎬 Animations

| Animation | Library | Duration | Trigger |
|---|---|---|---|
| Hero entrance timeline | GSAP | ~2.5s | Page load |
| Section scroll-reveal | Framer Motion | 0.4s | `useInView` (once) |
| Staggered card cascade | Framer Motion | 0.08–0.12s gaps | Viewport entry |
| Card hover lift + glow | Framer Motion + CSS | 0.2s | `:hover` |
| Word-by-word CTA heading | Framer Motion | 0.4s/word | Viewport entry |
| Navbar blur-in on scroll | CSS transition | 500ms | Scroll > 40px |
| Infinite testimonial marquee | CSS `@keyframes` | 35s loop | Always, pauses on hover |
| Gradient text shimmer | CSS `@keyframes` | 4s | Always |
| Theme toggle icon swap | Framer Motion | 0.2s | Click |

**Philosophy:** Short durations (0.2–0.5s), custom ease `[0.22, 1, 0.36, 1]`, `once: true` on scroll triggers, no layout shift.

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start
```

---

## 🔄 Potential Improvements

- **Smooth scroll** (Lenis) for buttery cross-browser scrolling
- **Contact form** with server action + validation
- **Image optimization** with `next/image` for real product screenshots
- **Accessibility** — full keyboard nav, ARIA landmarks, `prefers-reduced-motion` support
- **Performance** — lazy-load below-fold sections, code-split GSAP
- **Page transitions** with `AnimatePresence` for multi-page navigation
