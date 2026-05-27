# Tech Spec — Ana Agro Landing Page

## Dependencies

### Core

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^19 | UI framework |
| react-dom | ^19 | DOM renderer |
| vite | ^6 | Build tool |
| @vitejs/plugin-react | ^4 | Vite React integration |
| typescript | ^5.7 | Type safety |
| tailwindcss | ^4 | Utility-first CSS |
| @tailwindcss/vite | ^4 | Tailwind Vite plugin |

### Animation

| Package | Version | Purpose |
|---------|---------|---------|
| gsap | ^3.12 | Core animation engine — timelines, tweens, scroll-driven animations, WhatsApp conversation sequencing |
| lenis | ^1.2 | Smooth scroll with momentum (desktop only) |
| react-fast-marquee | ^1.6 | Client logo marquee loop (most robust marquee library) |

### Fonts

| Package | Version | Purpose |
|---------|---------|---------|
| @fontsource/instrument-serif | ^5 | Display/hero headline font |
| @fontsource-variable/inter | ^5 | WhatsApp message font |
| geist | ^1 | Geist Sans font (headings + body) — npm package provides both sans and mono |

### Icons

| Package | Version | Purpose |
|---------|---------|---------|
| lucide-react | ^0.500 | All section icons (brain, leaf, message-circle, etc.) |

### Dev

| Package | Version | Purpose |
|---------|---------|---------|
| @types/react | ^19 | React type definitions |
| @types/react-dom | ^19 | ReactDOM type definitions |

---

## Component Inventory

### Layout

| Component | Source | Reuse | Notes |
|-----------|--------|-------|-------|
| Navigation | Custom | 1× | Sticky nav with scroll-triggered glassmorphism transition. Mobile: hamburger + slide-in panel. |
| Footer | Custom | 1× | Three-column footer, final section |
| WhatsAppConversation | Custom | 2× | Reused in Hero and Demonstration sections with different message sequences. Accepts `messages` prop. Fully parameterized. |

### Sections

| Component | Source | Notes |
|-----------|--------|-------|
| HeroSection | Custom | Two-column layout, contains particle canvas + glow orb |
| DemonstrationSection | Custom | Centered layout, full WhatsApp conversation |
| FeaturesSection | Custom | Bento grid of 8 FeatureCards |
| SmartMemorySection | Custom | Two-column with text left, timeline right |
| CarouselSection | Custom | Contains 3DCarousel |
| PlansSection | Custom | Two pricing cards side by side |

### Reusable Components

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| FeatureCard | Custom | FeaturesSection (8×) | Glassmorphism card with 3D tilt on hover. Uses CSS `perspective` + `transform` on `onMouseMove`. |
| PricingCard | Custom | PlansSection (2×) | Glassmorphism card, Pro variant has pulsing glow. |
| SectionHeader | Custom | All 6 content sections | Reusable label + heading + optional subheading with scroll-triggered reveal. |
| ScrollReveal | Custom | All sections | Wrapper component for GSAP scroll-triggered fade-in-from-below. Wraps children and auto-triggers on viewport entry. |
| ParticleCanvas | Custom | HeroSection | Canvas 2D particle system (30–50 dots, green, slow drift). Runs in `requestAnimationFrame` loop. |
| GlowOrb | Custom | HeroSection, DemonstrationSection | CSS radial-gradient div with opacity pulse animation. Pure CSS, no JS needed. |

---

## Animation Implementation

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| WhatsApp conversation sequence | GSAP timeline | Single `gsap.timeline()` with chained `.to()` calls. Typing indicator is a separate timeline that plays between message reveals. Loop via `onComplete` callback with 5s delay. | **High** 🔒 |
| Particle system | Canvas 2D API | Hand-written rAF loop in a dedicated component. 30–50 particles with random position, velocity, opacity. Respawn when off-screen. No library needed — too simple for a physics engine. | **Medium** |
| 3D image carousel | CSS `transform-style: preserve-3d` + `rotateY` + `translateZ` | 10 images positioned with `rotateY(n * 36deg) translateZ(400px)` on a parent with `perspective: 1200px`. Continuous rotation via CSS `@keyframes` (40s linear infinite). Pause on hover via `animation-play-state`. | **Medium** |
| Feature card 3D tilt | Custom hook + CSS transforms | `onMouseMove` calculates cursor position relative to card center, applies `rotateX`/`rotateY` (max ±8deg) + scale(1.02). `perspective: 1000px` on parent. Reset on mouse leave with 0.5s transition. | **Medium** |
| Scroll-triggered section reveals | GSAP ScrollTrigger | `ScrollReveal` wrapper: `gsap.from()` with `autoAlpha: 0, y: 30`, triggered at `start: "top 85%"`. Stagger for card groups via `stagger: 0.1`. | **Low** |
| Nav bar scroll transition | CSS class toggle | Scroll listener adds/removes "scrolled" class at `scrollY > innerHeight`. CSS handles `background-color` + `backdrop-filter` transition (300ms). | **Low** |
| Mobile menu slide-in | CSS transitions | Panel uses `transform: translateX(100%) → translateX(0)` with 300ms transition. Overlay opacity fade. | **Low** |
| Hero page load sequence | GSAP timeline | Single timeline with `delay` offsets for each element group (nav → headline → subtext → CTAs → mockup → effects). ~2s total. | **Medium** |
| Pro card glow pulse | CSS `@keyframes` | `box-shadow` keyframe animation, 2s ease-in-out infinite. Pure CSS. | **Low** |
| WhatsApp mockup float | CSS `@keyframes` | `translateY(-5px → 5px)` over 4s ease-in-out infinite. Pure CSS. | **Low** |
| Hero glow orb pulse | CSS `@keyframes` | Opacity oscillates 0.08 ↔ 0.15 over 6s. Pure CSS. | **Low** |
| Green glow orb | CSS | Static `radial-gradient` div positioned behind content. No animation library needed. | **Low** |
| Arrow icon hover shift | CSS | `transform: translateX(0.25rem)` on parent hover. Pure CSS. | **Low** |
| Button hover effects | CSS | Background color, scale(1.02), box-shadow transitions. Pure CSS. | **Low** |
| Scroll-triggered nav background | JS + CSS | Scroll listener toggles class. CSS transition handles the visual change. | **Low** |

---

## State & Logic

### WhatsApp Conversation State Machine

The WhatsAppConversation component manages a simple state machine:

- States: `idle` → `typing` → `showing_message` → `pausing` → `reset`
- Messages are consumed sequentially from a prop-defined array
- Typing indicator plays as a GSAP tween (3 dots scaling), then resolves to show the message
- Each message has a configurable `delay` and `typingDuration`
- After all messages: 5s pause, then loop back to message 1
- On component unmount: kill all GSAP tweens/timelines to prevent memory leaks

### Feature Card 3D Tilt — Math

Each card tracks mouse position relative to its own center:
- `rotateY = (mouseX / cardWidth - 0.5) * 16` (max ±8deg)
- `rotateX = -(mouseY / cardHeight - 0.5) * 16` (max ±8deg, inverted)
- Applied via inline `transform` style with `perspective: 1000px` on parent
- `requestAnimationFrame` not needed — mouse events are infrequent enough

### Particle System — Canvas Lifecycle

- Component mounts → create canvas, start rAF loop
- Component unmounts → cancel rAF, cleanup
- Particles are simple objects: `{ x, y, vx, vy, opacity, size }`
- Each frame: update positions, wrap around edges, redraw
- No React state for particles — stored in a ref array for 60fps performance

---

## Other Key Decisions

### No shadcn/ui

This is a heavily custom-designed landing page with glassmorphism cards, brand-specific gradients, and no standard form patterns. Every component has custom styling that would override shadcn defaults entirely. Building from scratch is simpler than adapting a design system.

### Font Loading Strategy

- **Instrument Serif** and **Inter Variable**: Load via `@fontsource` packages with `font-display: swap`.
- **Geist Sans**: Use the `geist` npm package which includes both font files and CSS exports. Import the font CSS in the app entry point.
- WhatsApp UI uses Inter specifically — apply via CSS class scoped to the conversation component.

### Carousel — CSS 3D, Not Three.js

The carousel requirement (10 images, circular Y-rotation, 40s cycle) is achievable with pure CSS 3D transforms. Three.js would add ~150KB for a feature that needs no lighting, shaders, or interactivity beyond hover pause. CSS `preserve-3d` + `@keyframes` is the correct tool.

### Canvas 2D for Particles, Not WebGL

30–50 colored dots drifting slowly is well within Canvas 2D performance. WebGL would be over-engineering. The particle system runs in an isolated component with its own canvas element.
