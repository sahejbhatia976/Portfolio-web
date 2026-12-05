# Sahej Bhatia — Developer Portfolio

> *"Quiet interfaces, made luminous."*

**Live Portfolio:** [sahejbhatia976.github.io/Portfolio-web](https://sahejbhatia976.github.io/Portfolio-web/)

An editorial, strict dark-mode developer portfolio featuring luminous mouse-tracking bento grids, a custom HTML5 Canvas halftone dot-matrix portrait, interactive project previews, and static GitHub Pages deployment.

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, `output: "export"`) |
| **UI Library** | React 19 + TypeScript |
| **Styling** | Tailwind CSS v4 + CSS Custom Properties (`globals.css`) |
| **Motion** | Framer Motion (`fadeUpVariant` scroll-triggered stagger) |
| **Graphics** | Custom HTML5 2D Canvas (`DotPortrait`) |
| **Typography** | Playfair Display (Editorial Serif), Inter (Body), Geist Mono |
| **Hosting / CI** | GitHub Pages via GitHub Actions |

> **Note for recruiters:** This portfolio site itself is a static **Next.js + React + TypeScript** frontend (no backend/database server required for GitHub Pages), showcasing my full-stack **MERN**, **PHP/MySQL**, **Python/ML**, and **AI Automation** work.

---

## Key Features

- **Interactive Dot-Matrix Portrait (`DotPortrait.tsx`)**: Renders `avatar.jpg` onto a high-DPI HTML5 `<canvas>` as a monochrome halftone dot grid using perimeter flood-fill background masking, largest-component debris pruning, and local-contrast shadow recovery—smoothly transitioning into **full color on hover**.
- **Luminous Mouse-Tracking Bento Cards (`BentoCard.tsx` & `useMouseGlow.ts`)**: Translucent 1px borders (`rgba(255,255,255,0.05)`) illuminate with a `600px` radial spotlight gradient driven by `--mouse-x` / `--mouse-y` CSS variables.
- **Projects Grid with Cursor Preview & Direct Linking (`ProjectsSection.tsx`)**: Asymmetric 12-column bento grid showcasing:
  1. **Enterprise Car Rental & Fleet Platform** (`PHP 8.x`, `MySQL`, `Google OAuth 2.0`, `Razorpay`, `OpenRouter RAG`)
  2. **PromptCut Studio Pro** (`Electron`, `React`, `TypeScript`, `FFmpeg`, `Remotion`)
  3. **[FORGE — AI Fitness Coach](https://github.com/sahejbhatia976/FORGE-CHATBOT)** (`Python`, `FastAPI`, `Streamlit`, `Pydantic`)
  4. **ML Insight Hub** (`Python`, `Pandas`, `Scikit-learn`, `Streamlit`)
  5. **Jarvis** (`Python`, `OpenCV`, `MediaPipe`)
  Includes a viewport-clamped floating cursor preview popover on hover, detail modal on click, and direct linking support (`href`).
- **Experience, Stack & Credentials**:
  - **Experience:** Founder @ Synaaptiz.ai, Web Development Intern @ Insphere Solutions Pvt. Ltd., Business Development Specialist Intern @ Younity.in, Video Editor @ GROW PARTNER.
  - **Tech Vocabulary:** Categorized across *Web & Databases*, *Data, ML & LLMs*, and *Automation & Media*.
  - **Education & Recognition:** MCA (IITM, GGSIPU), BCA (SIMS, GGSIPU), IEEE 1st Position, UNESCO Changemaker recognition, and technical certifications.
- **Contact Form (`ContactSection.tsx`)**: Name, Email ID, and inquiry message fields with `mailto:` draft handoff and one-click clipboard copy fallback.

---

## Repository Structure

```text
.
├── .github/workflows/deploy.yml   # Automated GitHub Pages build & deploy
├── design.md                      # Luminous Dark design system specification
└── portfolio-app/                 # Next.js 16 application
    ├── app/
    │   ├── globals.css            # Design tokens, bento glow, glass navbar, tag tints
    │   ├── layout.tsx             # Root metadata & Google Fonts (Playfair Display, Inter)
    │   └── page.tsx               # Main portfolio composition
    ├── components/
    │   ├── layout/                # Navbar, Footer
    │   ├── sections/              # Hero, Projects, Experience, Stack, Credentials, Contact
    │   └── ui/                    # BentoCard, DotPortrait, ProjectCursorPreview, TechTag, etc.
    ├── data/                      # Typed portfolio content (projects, experience, stack, credentials)
    ├── hooks/                     # useMouseGlow, useScrollProgress
    ├── lib/                       # cn() Tailwind class utility
    ├── next.config.ts             # Static export + configurable GitHub Pages basePath
    └── public/                    # avatar.jpg & .nojekyll
```

---

## Local Development

```bash
cd portfolio-app
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Static Export Build

```bash
cd portfolio-app
npm run build
# Output generated in portfolio-app/out/
```

For subpath deployments (such as `username.github.io/Portfolio-web`), set:

```bash
NEXT_PUBLIC_BASE_PATH="/Portfolio-web" npm run build
```

---

## Contact

- **Email:** [sahejbhatia748@gmail.com](mailto:sahejbhatia748@gmail.com)
- **LinkedIn:** [linkedin.com/in/sahej-bhatia-91a475291](https://www.linkedin.com/in/sahej-bhatia-91a475291)
- **Venture:** [Synaaptiz.ai](https://synaaptiz.ai)
