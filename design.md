# Portfolio Design Specification: Luminous Dark
### *Sahej Bhatia — Full-Stack Developer, AI Automation, Python & LLM Integrations*

> **Theme Manifesto:** "Quiet interfaces, made luminous."
> A portfolio that speaks with precision — minimal noise, maximum signal. Every surface is a dark canvas waiting to be illuminated by intent.

---

## Table of Contents

1. [Core Aesthetic & Philosophy](#1-core-aesthetic--philosophy)
2. [Design Tokens](#2-design-tokens)
3. [Component Architecture](#3-component-architecture)
4. [Layout Architecture & Content Mapping](#4-layout-architecture--content-mapping)
5. [Animation & Interaction System](#5-animation--interaction-system)
6. [File & Folder Structure](#6-file--folder-structure)
7. [Technical Stack](#7-technical-stack)
8. [Accessibility & Performance](#8-accessibility--performance)
9. [Responsive Breakpoints](#9-responsive-breakpoints)

---

## 1. Core Aesthetic & Philosophy

### 1.1 Visual Language

| Attribute        | Definition                                                                          |
|------------------|-------------------------------------------------------------------------------------|
| **Theme**        | High-end editorial tech. Think *Vercel*, *Linear*, *Stripe Docs* — but personalized.|
| **Density**      | Information-dense without visual clutter. Every pixel earns its place.              |
| **Light Source** | The *user's cursor* is the only light source. Cards glow on proximity.              |
| **Motion**       | Purposeful, never decorative. Motion communicates state — nothing more.             |
| **Typography**   | Contrast between Serif display heads and geometric sans-serif body creates editorial tension. |

### 1.2 Tone of Voice

- **Headline Copy:** Short, confident, declarative. No filler adjectives.
- **Body Copy:** First-person, minimal. Results-oriented where possible.
- **Italics:** Used for *emphasis and artistry* within typographic compositions.
- **Code Tags:** Always wrapped in monospace — they are artifacts, not decoration.

### 1.3 The Bento Grid Philosophy

The entire layout is built on an **asymmetric bento box** grid: a CSS Grid system where cards of varying sizes cluster tightly together, creating a mosaic of information. No empty gutters. No wasted whitespace. Cards *breathe* through their internal padding alone.

```
┌──────────────────────┬─────────────┐
│                      │  Card B     │
│    Card A (2col)     ├─────────────┤
│                      │  Card C     │
├──────────┬───────────┴─────────────┤
│  Card D  │      Card E (2col)      │
└──────────┴─────────────────────────┘
```

---

## 2. Design Tokens

### 2.1 Color Palette (Strict Dark Mode)

```css
:root {
  /* ── Backgrounds ── */
  --color-bg-global:     #09090B;  /* Deep black — page canvas         */
  --color-bg-surface:    #121214;  /* Very dark grey — card background  */
  --color-bg-elevated:   #18181B;  /* Slightly elevated surface         */
  --color-bg-overlay:    #1C1C1F;  /* Modals, dropdowns                 */

  /* ── Borders ── */
  --color-border-default: rgba(255, 255, 255, 0.05);  /* Ultra-thin glass border */
  --color-border-hover:   rgba(255, 255, 255, 0.15);  /* On hover state          */
  --color-border-focus:   rgba(255, 255, 255, 0.30);  /* On focus state          */

  /* ── Text ── */
  --color-text-primary:   #EDEDED;  /* Cream — primary content          */
  --color-text-secondary: #A1A1AA;  /* Zinc — supporting text, captions */
  --color-text-muted:     #52525B;  /* Faint — metadata, timestamps     */
  --color-text-inverted:  #09090B;  /* For light-bg contexts            */

  /* ── Accent / Glow ── */
  --color-glow-white:     rgba(255, 255, 255, 0.10);  /* Radial mouse-track glow */
  --color-glow-intense:   rgba(255, 255, 255, 0.18);  /* Active/pressed state    */

  /* ── Semantic (Status) ── */
  --color-success:   #22C55E;   /* Green   — success states */
  --color-warning:   #F59E0B;   /* Amber   — caution states */
  --color-error:     #EF4444;   /* Red     — error states   */
  --color-info:      #3B82F6;   /* Blue    — info states    */

  /* ── Special: Tech Tag Tints ── */
  --tag-mern:    rgba(97, 218, 251, 0.10);   /* React cyan tint   */
  --tag-python:  rgba(255, 212, 59, 0.10);   /* Python yellow tint*/
  --tag-ai:      rgba(168, 85, 247, 0.10);   /* Purple AI tint    */
  --tag-auto:    rgba(34, 197, 94, 0.10);    /* Green auto tint   */
}
```

### 2.2 Typography

#### Font Stack

```css
:root {
  --font-display:   'Playfair Display', 'Newsreader', Georgia, serif;
  --font-body:      'Inter', 'Geist', -apple-system, sans-serif;
  --font-mono:      'Geist Mono', 'Fira Code', 'Cascadia Code', monospace;
}
```

#### Type Scale

| Token              | Size    | Weight | Line Height | Usage                          |
|--------------------|---------|--------|-------------|--------------------------------|
| `--text-display`   | 4.5rem  | 700    | 1.05        | Hero headline ("Sahej Bhatia") |
| `--text-h1`        | 3rem    | 600    | 1.1         | Section titles                 |
| `--text-h2`        | 2rem    | 600    | 1.2         | Card headings, project names   |
| `--text-h3`        | 1.375rem| 500    | 1.3         | Sub-headings, role titles      |
| `--text-body-lg`   | 1.125rem| 400    | 1.6         | Hero sub-headline              |
| `--text-body`      | 1rem    | 400    | 1.65        | Body copy                      |
| `--text-sm`        | 0.875rem| 400    | 1.5         | Captions, secondary labels     |
| `--text-xs`        | 0.75rem | 500    | 1.4         | Tech tags, metadata, badges    |
| `--text-mono`      | 0.8rem  | 400    | 1.4         | Code snippets, stack labels    |

#### Typographic Composition Rules

```
DISPLAY HEADING (Serif, Italic accents):
  "Sahej *Bhatia*"
  → "Sahej" in regular weight
  → "Bhatia" in italic

SECTION TAGS (Monospace, muted):
  [ 01 ] Projects
  [ 02 ] Experience
  [ 03 ] Stack

TECH TAGS (Mono, bordered):
  `React.js`  `Python`  `Node.js`
```

### 2.3 Spacing & Sizing

```css
:root {
  /* ── Base Grid Unit: 4px ── */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;

  /* ── Card Specifics ── */
  --card-padding:        var(--space-6);   /* 24px internal padding       */
  --card-padding-lg:     var(--space-8);   /* 32px for hero/project cards */
  --card-border-radius:  16px;             /* All cards                   */
  --card-border:         1px solid var(--color-border-default);

  /* ── Grid ── */
  --grid-gap:     12px;   /* Tight bento gap       */
  --grid-columns: 12;     /* 12-column base grid   */
  --grid-max-w:   1280px; /* Max layout width      */
  --section-gap:  var(--space-20);
}
```

### 2.4 Elevation & Shadow

```css
:root {
  /* No traditional box-shadows — replaced by glow system */
  --shadow-card:       0 0 0 1px var(--color-border-default);
  --shadow-glow:       0 0 40px rgba(255, 255, 255, 0.04);
  --shadow-glow-hover: 0 0 60px rgba(255, 255, 255, 0.08);
}
```

---

## 3. Component Architecture

### 3.1 BentoCard (Base Component)

The foundational unit of the entire design system.

```tsx
// components/ui/BentoCard.tsx

interface BentoCardProps {
  children:    React.ReactNode;
  className?:  string;
  colSpan?:    1 | 2 | 3 | 4;       // grid column span
  rowSpan?:    1 | 2;                 // grid row span
  glowColor?:  string;                // custom glow tint (default: white)
  href?:       string;                // makes card a link
  tag?:        string;                // top-left badge: "[ 01 ]"
  as?:         'div' | 'article' | 'section';
}
```

**Behavior:**
- Tracks mouse position via `mousemove` event listener.
- Applies a `radial-gradient` centered on cursor coordinates as a CSS custom property.
- Border opacity transitions from `0.05` → `0.15` on hover.
- Scales to `1.01` on hover via `transform`.

```css
.bento-card {
  background:    var(--color-bg-surface);
  border:        var(--card-border);
  border-radius: var(--card-border-radius);
  padding:       var(--card-padding);
  position:      relative;
  overflow:      hidden;
  transition:    transform 300ms ease, border-color 300ms ease;

  &::before {
    content:  '';
    position: absolute;
    inset:    0;
    background: radial-gradient(
      600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
      var(--color-glow-white),
      transparent 70%
    );
    opacity:    0;
    transition: opacity 300ms ease;
    pointer-events: none;
    border-radius: inherit;
  }

  &:hover {
    transform:    scale(1.01);
    border-color: var(--color-border-hover);

    &::before { opacity: 1; }
  }
}
```

### 3.2 TechTag Component

```tsx
// components/ui/TechTag.tsx

interface TechTagProps {
  label:    string;
  category: 'mern' | 'python' | 'ai' | 'automation' | 'default';
  icon?:    React.ReactNode;
}
```

```css
.tech-tag {
  font-family:   var(--font-mono);
  font-size:     var(--text-xs);
  padding:       4px 10px;
  border-radius: 6px;
  border:        1px solid var(--color-border-default);
  background:    var(--tag-mern);   /* swap per category */
  color:         var(--color-text-secondary);
  display:       inline-flex;
  align-items:   center;
  gap:           6px;
  white-space:   nowrap;
}
```

### 3.3 SectionLabel Component

```css
/* Renders: [ 01 ] Selected Projects */
.section-label {
  font-family:    var(--font-mono);
  font-size:      0.7rem;
  color:          var(--color-text-muted);
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom:  var(--space-6);
  display:        flex;
  align-items:    center;
  gap:            var(--space-3);
}

.section-label::after {
  content:    '';
  flex:       1;
  height:     1px;
  background: var(--color-border-default);
}
```

### 3.4 GlowButton Component

```css
.glow-button-primary {
  background:    var(--color-bg-elevated);
  border:        1px solid var(--color-border-hover);
  color:         var(--color-text-primary);
  padding:       12px 28px;
  border-radius: 10px;
  font-family:   var(--font-body);
  font-size:     0.9rem;
  font-weight:   500;
  cursor:        pointer;
  transition:    all 200ms ease;
  position:      relative;
  overflow:      hidden;

  &::after {
    content:    '';
    position:   absolute;
    inset:      0;
    background: radial-gradient(ellipse at center, rgba(255,255,255,0.08) 0%, transparent 70%);
    opacity:    0;
    transition: opacity 200ms ease;
  }

  &:hover {
    border-color: rgba(255, 255, 255, 0.35);
    box-shadow:   0 0 20px rgba(255, 255, 255, 0.05);

    &::after { opacity: 1; }
  }
}
```

---

## 4. Layout Architecture & Content Mapping

### 4.1 Global Layout Shell

```
┌─────────────────────────────────────────┐
│              <Navbar />                 │  Fixed, blur-backdrop
├─────────────────────────────────────────┤
│              <HeroSection />            │  Full viewport height
├─────────────────────────────────────────┤
│            <ProjectsSection />          │  Bento grid
├─────────────────────────────────────────┤
│           <ExperienceSection />         │  Single wide card
├─────────────────────────────────────────┤
│             <StackSection />            │  Dense icon grid
├─────────────────────────────────────────┤
│              <ContactSection />         │  Minimal CTA
├─────────────────────────────────────────┤
│               <Footer />               │  One-liner
└─────────────────────────────────────────┘
```

---

### 4.2 Navbar

```
[ SB ]                         Projects  Experience  Stack  [ Contact ↗ ]
```

- **Left:** Monogram `SB` in a `24×24` dark bordered box.
- **Center:** Ghost navigation links.
- **Right:** `Contact ↗` ghost button.
- **Behavior:** `position: fixed`, `backdrop-filter: blur(12px)`, `background: rgba(9,9,11,0.8)`.
- **Scroll:** Border opacity increases to `0.10` after `50px` scroll.

---

### 4.3 Hero Section

```
┌─────────────────────────────────────────────────────────┐
│  ● AVAILABLE FOR WORK  ·  MCA Candidate                 │
│                                                         │
│  Sahej                                                  │
│  Bhatia.                                                │
│                                                         │
│  Full Stack Developer (MERN) | AI Automation            │
│  Python & LLM Integrations                              │
│                                                         │
│  MCA candidate building modern web applications,        │
│  AI-powered products, and automation workflows.         │
│  Founder of Synaaptiz.ai.                               │
│                                                         │
│  [ View Projects ↓ ]   [ Contact Me ↗ ]                │
│                                                         │
│  ──────────────────────────────────────────────────── │
│  React  ·  Node.js  ·  Python  ·  LLMs  ·  FFmpeg      │
└─────────────────────────────────────────────────────────┘
```

**Typographic Treatment:**
```
"Sahej"   — Playfair Display, 5rem, weight: 700, color: #EDEDED
"Bhatia." — Playfair Display, 5rem, weight: 700, font-style: italic
```

**Status Badge:** Pulsing green dot, pill border, monospace text.

**Scroll Indicator:** Bottom-center `↓ scroll` muted text with slow bounce.

---

### 4.4 Projects Section — "The Signature Moment"

**Section Label:** `[ 01 ] Selected Projects`

**Bento Grid Layout (12-col base):**

```
┌──────────────────────────┬──────────────┐
│                          │              │
│   PromptCut Studio Pro   │  ML Insight  │
│   col-span: 7            │  Hub         │
│                          │  col-span: 5 │
│                          │              │
├──────────────────────────┴──────────────┤
│                                         │
│   Jarvis — Hand Gesture Control System  │
│   col-span: 12                          │
│                                         │
└─────────────────────────────────────────┘
```

#### Card Anatomy

```
┌──────────────────────────────────────────┐
│  [ ↗ ]                          [ 2024 ] │
│                                          │
│  PromptCut Studio Pro                    │
│  AI-Powered Video Editing Platform.      │
│                                          │
│  ───────────────────────────────────── │
│                                          │
│  `Electron` `React` `TypeScript` `FFmpeg`│
└──────────────────────────────────────────┘
```

#### Project Data Map

| Project                   | Description                           | Tags                                          | Size    |
|---------------------------|---------------------------------------|-----------------------------------------------|---------|
| **PromptCut Studio Pro**  | AI-Powered Video Editing Platform     | `Electron` `React` `TypeScript` `FFmpeg`      | 7 cols  |
| **ML Insight Hub**        | Auto EDA & Multi-Model AutoML Dashboard | `Python` `Pandas` `Scikit-learn` `Streamlit`| 5 cols  |
| **Jarvis**                | Hand Gesture Control System           | `Python` `OpenCV` `MediaPipe`                 | 12 cols |

**Jarvis (Wide Card) Special Treatment:**
- Full-width card with subtle green gradient hint.
- Italic pull-quote: *"Control the machine with your hands."*

---

### 4.5 Experience Section — "Dense Work, Quietly Framed"

**Section Label:** `[ 02 ] Experience`

```
┌─────────────────────────────────────────────────────┐
│  Founder                                            │
│  Synaaptiz.ai                          2026 — ∞ ⬡  │
│  ───────────────────────────────────────────────── │
│  Web Development Intern                             │
│  Insphere Solutions                            2025 │
│  ───────────────────────────────────────────────── │
│  Business Development Intern                        │
│  Younity.in                                    2024 │
│  ───────────────────────────────────────────────── │
│  Video Editor                                       │
│  GROW PARTNER                                  2024 │
└─────────────────────────────────────────────────────┘
```

**Row Anatomy:**
```
[Role Title]   → h3, primary color, 1.1rem
[Company]      → body, secondary color, 0.9rem
[Year]         → right-aligned, muted, monospace
```

**Founder Row:** `⬡ ACTIVE` green badge + slightly elevated background.

---

### 4.6 Stack Section — "A Small *Vocabulary*"

**Section Label:** `[ 03 ] A Small Vocabulary`

```
┌─────────────────┬─────────────────┬─────────────────┐
│  MERN STACK     │  DATA & AI      │  AUTOMATION     │
│  ─────────────  │  ─────────────  │  ─────────────  │
│  MongoDB        │  Python         │  Make.com       │
│  Express.js     │  Scikit-learn   │  n8n            │
│  React.js       │  Pandas         │  Twilio         │
│  Node.js        │  LLMs           │  UChat          │
└─────────────────┴─────────────────┴─────────────────┘
```

**Color Accent per Category:**
```
MERN Stack  → border-bottom: 2px solid rgba(97, 218, 251, 0.4)   (cyan)
Data & AI   → border-bottom: 2px solid rgba(168, 85, 247, 0.4)   (purple)
Automation  → border-bottom: 2px solid rgba(34, 197, 94, 0.4)    (green)
```

---

### 4.7 Contact Section

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│      Let's build something                          │
│      that *matters*.                                │
│                                                     │
│      Available for freelance, contracts,            │
│      and interesting problems.                      │
│                                                     │
│      [ hello@synaaptiz.ai ]   [ LinkedIn ↗ ]       │
│                                                     │
└─────────────────────────────────────────────────────┘
```

---

## 5. Animation & Interaction System

### 5.1 On-Mount Animations (Framer Motion)

```tsx
// Shared animation variant — apply everywhere
const fadeUpVariant = {
  hidden:  { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity:    1,
    y:          0,
    transition: {
      delay:    i * 0.1,
      duration: 0.5,
      ease:     [0.22, 1, 0.36, 1],  // custom ease-out cubic
    },
  }),
};

// Usage
<motion.div
  variants={fadeUpVariant}
  initial="hidden"
  whileInView="visible"
  viewport={{ once: true, margin: "-50px" }}
  custom={index}
/>
```

### 5.2 Mouse-Tracking Glow Hook

```tsx
// hooks/useMouseGlow.ts

export function useMouseGlow(ref: React.RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      el.style.setProperty('--mouse-x', `${x}%`);
      el.style.setProperty('--mouse-y', `${y}%`);
    };

    el.addEventListener('mousemove', handleMove);
    return () => el.removeEventListener('mousemove', handleMove);
  }, [ref]);
}
```

### 5.3 Card Hover State Specification

| Property           | Default                        | Hover                             | Duration |
|--------------------|--------------------------------|-----------------------------------|----------|
| `transform`        | `scale(1)`                     | `scale(1.01)`                     | 300ms    |
| `border-color`     | `rgba(255,255,255, 0.05)`      | `rgba(255,255,255, 0.15)`         | 300ms    |
| `::before opacity` | `0`                            | `1`                               | 300ms    |
| `box-shadow`       | `none`                         | `0 0 40px rgba(255,255,255,0.04)` | 300ms    |

**Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` — snappy ease-out.

### 5.4 Status Pulse Animation

```css
@keyframes pulse-dot {
  0%, 100% { opacity: 1;    transform: scale(1);    }
  50%       { opacity: 0.4; transform: scale(0.85); }
}

.status-dot {
  width:      8px;
  height:     8px;
  background: var(--color-success);
  border-radius: 50%;
  animation:  pulse-dot 2s ease-in-out infinite;
}
```

### 5.5 Reduced Motion Respect

```tsx
const shouldAnimate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Pass to Framer Motion:
<motion.div animate={shouldAnimate ? "visible" : "hidden"} />
```

---

## 6. File & Folder Structure

```
src/
├── app/
│   ├── layout.tsx            # Root layout, font loading, meta
│   ├── page.tsx              # Main portfolio page
│   └── globals.css           # Design tokens, resets, base styles
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── StackSection.tsx
│   │   └── ContactSection.tsx
│   │
│   └── ui/
│       ├── BentoCard.tsx         # Base card + glow system
│       ├── TechTag.tsx           # Monospace tech badge
│       ├── GlowButton.tsx        # Primary/ghost CTA
│       ├── SectionLabel.tsx      # "[ 01 ] Section Name"
│       ├── StatusBadge.tsx       # "● AVAILABLE FOR WORK"
│       └── ProjectCard.tsx       # Extended BentoCard
│
├── hooks/
│   ├── useMouseGlow.ts           # Mouse position → CSS vars
│   └── useScrollProgress.ts      # Scroll % for navbar
│
├── data/
│   ├── projects.ts               # Project data array
│   ├── experience.ts             # Work history array
│   └── stack.ts                  # Technology categories
│
├── lib/
│   └── utils.ts                  # cn(), classnames helper
│
└── public/
    └── fonts/                    # Self-hosted Geist, Geist Mono
```

---

## 7. Technical Stack

| Layer           | Technology              | Rationale                                      |
|-----------------|-------------------------|------------------------------------------------|
| **Framework**   | Next.js 14 (App Router) | SSG, SEO, font optimization                    |
| **Language**    | TypeScript              | Type safety, better DX                         |
| **Styling**     | Tailwind CSS v4 + CSS vars | Utility-first + design token flexibility    |
| **Animation**   | Framer Motion           | Declarative, GPU-accelerated                   |
| **Icons**       | Lucide React            | Clean, consistent stroke icons                 |
| **Tech Icons**  | Devicons (SVG)          | Official language/framework logos              |
| **Deployment**  | Vercel                  | Zero-config, edge network                      |

### Optional Enhancements

| Feature             | Library             | When to Add                              |
|---------------------|---------------------|------------------------------------------|
| Smooth scroll       | Lenis               | Momentum-based scrolling                 |
| OG Image gen        | `@vercel/og`        | Dynamic social card                      |
| Contact form        | Resend + React Email| If replacing mailto link                 |
| Analytics           | Vercel Analytics    | Privacy-first page analytics             |

---

## 8. Accessibility & Performance

### 8.1 Color Contrast (WCAG 2.1 AA)

| Pair                            | Ratio      | Pass |
|---------------------------------|------------|------|
| `#EDEDED` on `#121214`          | ~12.5:1    | ✓    |
| `#A1A1AA` on `#121214`          | ~5.9:1     | ✓    |
| `#22C55E` on `#121214`          | ~6.2:1     | ✓    |

### 8.2 Focus Rings

```css
:focus-visible {
  outline:        2px solid rgba(255, 255, 255, 0.5);
  outline-offset: 4px;
  border-radius:  4px;
}
```

### 8.3 Performance Targets (Core Web Vitals)

| Metric | Target  | Strategy                                            |
|--------|---------|-----------------------------------------------------|
| LCP    | < 1.5s  | Preload hero fonts; no above-fold images            |
| CLS    | < 0.05  | Reserve layout space for all dynamic content        |
| INP    | < 200ms | Passive event listeners for mouse tracking          |
| FCP    | < 1.0s  | Minimal JS blocking; static HTML shell              |

### 8.4 Font Loading Strategy

```tsx
// app/layout.tsx
import { Playfair_Display, Inter } from 'next/font/google';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});
```

---

## 9. Responsive Breakpoints

### 9.1 Breakpoint Scale

```css
--bp-sm:   640px;
--bp-md:   768px;
--bp-lg:  1024px;
--bp-xl:  1280px;   /* Primary design target */
--bp-2xl: 1536px;
```

### 9.2 Grid Collapse Strategy

| Section     | Desktop (xl)           | Tablet (md)         | Mobile (sm)      |
|-------------|------------------------|---------------------|------------------|
| Hero        | 2-col (content+spacer) | 1-col, centered     | 1-col, centered  |
| Projects    | 7+5 col, then 12       | 2-col equal         | 1-col stacked    |
| Experience  | 12-col single card     | 12-col single card  | 1-col compact    |
| Stack       | 3-col categories       | 3-col smaller       | 1-col stacked    |
| Contact     | Centered, max-w-2xl    | Full width          | Full width       |

### 9.3 Mobile Adjustments

```css
@media (max-width: 640px) {
  --text-display: 2.75rem;
  --card-padding: 16px;
  --grid-gap:     8px;

  /* Disable mouse glow on touch — replace with tap ripple */
  .bento-card::before { display: none; }
}
```

---

## Appendix A: Design Principles Checklist

Before shipping any component, validate:

- [ ] **Every surface is dark.** No white backgrounds — ever.
- [ ] **Borders are whispers.** Never louder than `rgba(255,255,255,0.15)` except on focus.
- [ ] **Typography creates hierarchy.** Serif vs. Sans-serif contrast must be intentional.
- [ ] **Glow is earned.** Only cursor interaction and focused elements may glow.
- [ ] **Motion has direction.** Always upward (`y: 10 → 0`), always eases out.
- [ ] **Tags are monospace.** Never serif or sans-serif for tech tags.
- [ ] **Spacing is consistent.** Always use `--space-*` tokens. No magic numbers.
- [ ] **Color has meaning.** Cyan = MERN · Purple = AI · Green = Automation.

---

## Appendix B: Key Copy Reference

```
HERO HEADLINE:      Sahej Bhatia.
HERO SUBLINE:       Full Stack Developer (MERN) | AI Automation | Python & LLM Integrations
HERO SUMMARY:       MCA candidate building modern web applications, AI-powered products,
                    and automation workflows. Founder of Synaaptiz.ai.
HERO CTA:           View Projects  /  Contact Me
STATUS BADGE:       ● AVAILABLE FOR WORK

SECTION LABELS:
  [ 01 ] Selected Projects
  [ 02 ] Experience
  [ 03 ] A Small Vocabulary

CONTACT HEADER:     Let's build something that *matters*.
CONTACT SUBLINE:    Available for freelance, contracts, and interesting problems.
CONTACT EMAIL:      hello@synaaptiz.ai
```

---

*Specification v1.0 — 2026-08-30*
*Authored for: Sahej Bhatia · Synaaptiz.ai*
