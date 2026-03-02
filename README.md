# Peroxia Technologies — Modern Animated Landing Page

A premium, animation-rich landing page for Peroxia Technologies built with **Next.js 16** (App Router), **Tailwind CSS v4**, **Framer Motion**, **GSAP**, and **Lucide React**.

Live Demo: [Deployed on Vercel](#)

---

## 🎨 Approach & Design Decisions

### Design Direction
- **Dark-first aesthetic** with a deep navy/black base (`#050510`) and electric blue (`#3b82f6`) + violet (`#7c3aed`) accent palette
- **Glassmorphism** for cards and the navbar — `backdrop-filter: blur()` with semi-transparent borders
- **Geometric background elements** — radial gradient orbs, CSS grid patterns, and spinning ring elements in the CTA
- **Strong typography hierarchy** using Inter font with sizes ranging from `text-xs` (labels) to `text-7xl` (hero)
- **Generous whitespace** via responsive `section-padding` utility (5rem → 7rem → 8rem)

### Architecture
- **100% client components** — every section is `"use client"` for rich interactivity
- **Component-per-section** architecture in `src/components/` — each section is self-contained with its own data, animations, and responsive styles
- **No prop drilling** — data lives alongside the component that renders it for simplicity and readability
- **CSS design system** in `globals.css` — custom properties for all colors, radii, and utilities (`.glass`, `.glass-card`, `.glow-border`, `.btn-primary`, etc.)

---

## 🎬 Animation Decisions

All animations are **short and intentional** — they enhance the user experience without being jarring:

| Animation | Library | Duration | Description |
|-----------|---------|----------|-------------|
| Hero entrance timeline | GSAP | ~2.5s total | Staggered reveal of badge → heading → subtitle → CTA → stats using `gsap.timeline()` |
| Scroll-reveal sections | Framer Motion | 0.4s each | `useInView` hook triggers fade-up animations when content enters viewport |
| Staggered card animation | Framer Motion | 0.08–0.12s gaps | `staggerChildren` creates a cascade effect for card grids |
| Hover lift + glow | Framer Motion | 0.2–0.25s | `whileHover={{ y: -6 }}` with CSS glow-border pseudo-elements |
| CTA button pulse | Framer Motion | instant | `whileHover={{ scale: 1.05, boxShadow: "0 0 40px..." }}` |
| Word-by-word heading | Framer Motion | 0.4s/word | Each word animates independently with staggered delays |
| Navbar glassmorphism | CSS + React state | 500ms | `transition-all duration-500` backdrop blur appears on scroll |
| Infinite marquee | CSS @keyframes | 35–40s | `translateX(-50%)` loop with `animation-play-state: paused` on `:hover` |
| Gradient text shimmer | CSS @keyframes | 4s | `background-position` animation on gradient-clipped text |

### Animation Philosophy
- **Short durations** (0.2–0.5s) for viewport entry so content doesn't feel delayed
- **Ease curve** `[0.22, 1, 0.36, 1]` — a custom cubic bezier that starts fast and decelerates naturally
- **`once: true`** on all scroll triggers so animations play only on first view, not on every scroll
- **No layout shift** — all animated elements have explicit dimensions or start with `opacity: 0` / `y: 20`

---

## 🛠️ Tech Choices

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.1.6 | App Router, React Server Components foundation |
| **React** | 19.2.3 | UI rendering |
| **Tailwind CSS** | v4 | Utility-first styling with `@theme inline` |
| **Framer Motion** | Latest | Declarative scroll animations, hover states, stagger effects |
| **GSAP** | Latest | Hero entrance timeline (more control over sequencing) |
| **Lucide React** | Latest | Consistent, minimal icons across all sections |
| **TypeScript** | 5+ | Type safety |

### Why this mix?
- **Framer Motion** excels for scroll-triggered, component-level animations with `useInView` and `variants`
- **GSAP** provides superior timeline sequencing for the hero entrance where precise stagger/delay control matters
- **Tailwind v4** with `@theme inline` for zero-runtime CSS custom properties mapped to utility classes

---

## 📂 Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system + keyframe animations
│   ├── layout.tsx           # Root layout with Inter font + metadata
│   └── page.tsx             # Main page composing all sections
└── components/
    ├── Navbar.tsx            # Sticky glassmorphism navbar
    ├── Hero.tsx              # GSAP-animated hero + gradient orbs
    ├── About.tsx             # Company overview + metric cards
    ├── Services.tsx          # 4 service cards with glow borders
    ├── Features.tsx          # 8-feature grid
    ├── Methodology.tsx       # 4-step process cards
    ├── Testimonials.tsx      # Infinite marquee (hover-pause)
    ├── CTASection.tsx        # Word-by-word animated CTA
    └── Footer.tsx            # Multi-column footer
```

---

## 🔄 Tradeoffs & Improvements (if more time)

### What I'd improve
- **Smooth scroll library** (Lenis) for buttery scroll feel across all browsers
- **Page transition animation** using `AnimatePresence` for route changes
- **Parallax effects** with GSAP ScrollTrigger on background orbs (currently static CSS animation)
- **Contact form** with server action and validation
- **Image optimization** — actual product screenshots or generated visuals with `next/image`
- **Accessibility audit** — full keyboard navigation testing, ARIA landmarks, reduced-motion media query
- **Performance profiling** — lazy-load below-fold sections, code-split GSAP

### Conscious tradeoffs
- **All client components** — chosen for animation richness over SSR performance. In production, I'd use a hybrid approach with server components for static content
- **No external image assets** — used gradient/icon-based visuals to avoid placeholder images
- **CSS-only marquee** — simpler than a JS-driven solution, but can't implement variable speed or snap-to-card behavior

---

## 🚀 Getting Started

```bash
npm install
npm run dev
# Open http://localhost:3000
```

```bash
npm run build   # Production build
npm start       # Serve production build
```
