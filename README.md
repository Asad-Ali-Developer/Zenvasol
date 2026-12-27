## 1. Visual Identity & Dual-Theme Design System

Built around an **Architectural Kinetic Minimalism** aesthetic—pairing Swiss grid precision, razor-thin structural borders, subtle telemetry typography, and smooth spatial depth without generic neon gradients or cluttered templates. Every token derives directly from the Zenvasol indigo-and-sage logo.

| Token Role | Light Mode ("Architectural Studio") | Futuristic Dark Mode ("Obsidian Telemetry") | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas Background** | `#F7F9FA` | `#090E1A` | Page viewport base |
| **Elevated Surface** | `#FFFFFF` | `#10182B` (`70%` opacity + `backdrop-blur-xl`) | Bento cards, modals, glass navbars |
| **Brand Primary** | `#182238` (Logo Indigo-Ink) | `#F1F5F9` (Crisp Ice White) | Primary headings, wordmark, high-contrast UI |
| **Brand Accent** | `#4E8C7D` (Logo Sage-Green) | `#5EC2A8` (Luminous Sage) | Primary CTAs, active tabs, live indicators, shader nodes |
| **Accent Glow / Tint** | `#EAF3F0` | `rgba(94, 194, 168, 0.14)` | Subtle hover spotlights, badge backgrounds, radial blurs |
| **Secondary Text** | `#4B5565` | `#94A3B8` | Body copy, metadata, captions |
| **Structural Border** | `#E2E8F0` | `rgba(148, 163, 184, 0.14)` | `1px` architectural grid hairlines and card dividers |

**Typography & Iconography Rules**
* **Display & Headings:** `Plus Jakarta Sans` or `Space Grotesk` (tight tracking `-0.03em`, medium/semibold weight) to echo the geometric-humanist Zenvasol wordmark.
* **Body Copy:** `Inter` or `Geist Sans` for effortless legibility on dense ERP and architecture case studies.
* **Technical Metadata:** `JetBrains Mono` or `Geist Mono` (`11px–12px`, uppercase, `tracking-widest`) for futuristic micro-labels like `01 // ERP ARCHITECTURE`, `SYSTEM STATUS: AVAILABLE`, and live latency/deliverable tags.
* **Lucide Icons (`lucide-react`):** Standardize on `strokeWidth={1.5}` and `18px–20px` sizing inside subtle `1px`-bordered rounded containers so icons look engineered and bespoke rather than default.

---

## 2. Hero Background Animation & Motion Architecture

To achieve a futuristic feel that loads instantly and holds 60fps across desktop and mobile, engineer a custom **Kinetic Ribbon Mesh** instead of heavy video files or generic particle clouds.

* **Home Hero Background (`HeroKineticCanvas.tsx`):**
  * **Engine:** Lightweight HTML5 `canvas` layered behind the hero content (`pointer-events-none`, capped at `devicePixelRatio <= 2`).
  * **Visual Behavior:** A subtle isometric architectural dot-grid paired with 3–5 flowing Bézier data-ribbons (echoing the interlocking curves of the Zenvasol `Z` mark) moving slowly in deep indigo (`#182238`) and sage (`#4E8C7D` / `#5EC2A8`).
  * **Interactivity:** Soft magnetic cursor field—moving the pointer subtly brightens nearby grid nodes and gently bends the nearest spline with damped spring physics.
  * **Theme Awareness:** Reads the active `next-themes` value so Light Mode renders crisp architectural blueprint lines while Dark Mode renders an illuminated obsidian telemetry field.
  * **Performance & Accessibility:** Automatically pauses via `IntersectionObserver` when scrolled past the fold and falls back to a clean static SVG architectural grid when `prefers-reduced-motion: reduce` is enabled.
* **Site-Wide Motion Primitives (`components/motion/`):**
  * `RevealMask`: Masked vertical text/element entrance with cubic-bezier `[0.16, 1, 0.3, 1]`.
  * `SpotlightCard`: Tracks cursor coordinates via CSS variables (`--mouse-x`, `--mouse-y`) to project a faint sage border-and-surface illumination on hover.
  * `MagneticButton`: Subtle pointer attraction on primary CTAs.
  * `SharedTabIndicator`: Uses Framer Motion `layoutId` for fluid pill transitions across portfolio filters and service tabs.

---

## 3. Multi-Page Information Architecture

Every route is engineered to convert visitors into Web, Mobile, and ERP clients while keeping layouts dynamic and structurally consistent.

| Route | Page Title | Strategic Purpose & Signature Sections |
| :--- | :--- | :--- |
| `/` | **Home** | Full-bleed Kinetic Hero + `Cmd+K` Quick Command prompt, Live Capabilities Ticker, Asymmetric Bento Grid (Web, Mobile, ERP), Selected Case Studies with hover previews, 4-Step Engineering Flow, Human-Crafted Philosophy block, High-contrast CTA. |
| `/services` | **Solutions Hub** | Side-by-side capability overview across Web Platforms, Mobile Apps, and Custom ERPs, plus an interactive Architecture Stack Matrix and Engagement Models (Fixed Scope vs. Dedicated Retainer). |
| `/services/[slug]` | **Dynamic Service Detail** | Consistent, data-driven deep dives (`web-engineering`, `mobile-apps`, `custom-erp`). Renders Hero Telemetry, Key Business Outcomes, Technical Architecture Breakdown, Deliverables Grid, Related Case Studies, and a pre-selected Contact CTA. |
| `/work` | **Case Studies Archive** | Filterable showcase (`All`, `Web`, `Mobile`, `ERP`) with animated grid reflow, live metrics badges (e.g., `-42% Ops Time`), and instant search. |
| `/work/[slug]` | **Dynamic Case Study Detail** | Consistent narrative layout: Project Telemetry Header (Client, Role, Timeline, Stack), Executive Impact Bento, Problem vs. System Architecture, Interactive Screenshot/Device Showcase, Engineering Highlights, and Next Case Study footer link. |
| `/process` | **Engineering Playbook** | Interactive vertical timeline showing Discovery, System Architecture, Iterative Sprints, Automated QA/Security, and Launch/Support—critical for building enterprise ERP trust. |
| `/about` | **Studio & Founder** | The story behind Zenvasol, engineering principles ("Zero Bloat, Human-First UX"), full technology radar, and direct studio credentials. |
| `/contact` | **Project Scope & Inquiry** | Multi-step or smart single-page project configurator (`react-hook-form` + `zod` + `shadcn/ui`) allowing leads to pick solution types, target timeline, and budget range, with instant validation and toast confirmation. |

---

## 4. Reusable Component Architecture

Organize components into four strict layers so detail pages and landing sections stay 100% consistent:

1. **Primitives (`components/ui/`):** Generated via `shadcn/ui` (`Button`, `Badge`, `Card`, `Form`, `Input`, `Textarea`, `Select`, `Tabs`, `Sheet`, `Dialog`, `Command`, `Separator`, `Sonner`, `Tooltip`) and restyled once in `globals.css` with Zenvasol radius, border, and focus-ring tokens.
2. **Layout Chrome (`components/layout/`):**
   * `SiteHeader`: Floating glass navigation bar with Zenvasol logo lockup, active route indicator, `Cmd+K` command menu trigger, and smooth Light/Dark theme toggle.
   * `CommandPalette`: Futuristic keyboard-first navigation (`Cmd+K` / `Ctrl+K`) to jump straight to Web/Mobile/ERP pages, switch themes, or copy studio email.
   * `SiteFooter`: Architectural multi-column footer with subtle large-scale Zenvasol watermark and live availability indicator.
3. **Reusable Page Patterns (`components/shared/`):**
   * `SectionHeader`: Monospace index eyebrow (`02 // SOLUTIONS`) + sharp display heading + concise lead copy.
   * `DetailHero`: Shared header component powering both `/services/[slug]` and `/work/[slug]` for visual continuity.
   * `BentoGrid` & `SpotlightCard`: Reusable asymmetric grid cells with consistent hover illumination and Lucide icon badges.
   * `TechStackPills`: Standardized tech badges with consistent spacing across cards and detail views.
   * `CTASection`: Reusable conversion band dynamically accepting context (e.g., `"Ready to architect your ERP?"` on the ERP detail page).
4. **Feature Modules (`components/sections/` & `components/forms/`):**
   * `HeroKineticCanvas`, `ProjectFilterGrid`, `ProcessTimeline`, and `ContactProjectForm` (Zod-validated).

---

## 5. Step-by-Step Build Roadmap

### Phase 1: Project Initialization & Theme Foundation
1. Scaffold Next.js (App Router + TypeScript + Tailwind CSS + ESLint) and enable `strict: true` in `tsconfig.json`.
2. Install core packages: `lucide-react`, `framer-motion`, `next-themes`, `zod`, `react-hook-form`, `@hookform/resolvers`, and initialize `shadcn/ui`.
3. Configure `next/font/google` in `app/layout.tsx` (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`) and bind CSS variables.
4. Define all Light and Dark CSS variables (`--background`, `--foreground`, `--primary`, `--accent`, `--border`) in `app/globals.css` mapped directly to `#182238` and `#4E8C7D` / `#5EC2A8`.
5. Wrap the app in `ThemeProvider` (`attribute="class"`, `defaultTheme="dark"`, `enableSystem`) so there is zero hydration flash.

### Phase 2: Brand Assets, Navigation & Futuristic Chrome
1. Convert the final Zenvasol SVG icon and full lockup into typed React components (`components/brand/ZenvasolLogo.tsx`) supporting `icon-only`, `horizontal`, `light`, and `dark` variants.
2. Build `SiteHeader` with frosted glass scroll transitions, mobile `Sheet` drawer, `ThemeToggle` (animated Sun/Moon swap using Lucide), and the `Cmd+K` `CommandPalette`.
3. Build `SiteFooter` with quick links, social profiles, and a live studio availability badge.

### Phase 3: Hero Background Animation & Motion System
1. Implement `HeroKineticCanvas.tsx` with `requestAnimationFrame`, cursor-reactive grid nodes, and indigo/sage spline ribbons.
2. Add `IntersectionObserver` pause/resume and `prefers-reduced-motion` fallback.
3. Build `RevealMask`, `SpotlightCard`, and `MagneticButton` in `components/motion/`, testing frame pacing in Chrome DevTools Performance tab.

### Phase 4: Typed Content Architecture & Dynamic Detail Routes
1. Create strongly typed schemas in `types/content.ts` for `ServiceItem` and `CaseStudyItem`.
2. Populate structured data modules in `data/services.ts` (`web-engineering`, `mobile-apps`, `custom-erp`) and `data/projects.ts` (3–6 flagship showcase projects with metrics, architecture notes, and stack lists).
3. Build `app/services/[slug]/page.tsx` and `app/work/[slug]/page.tsx` using `generateStaticParams()` for static pre-rendering and `generateMetadata()` for dynamic per-page SEO titles and OpenGraph tags.
4. Add custom `not-found.tsx` handling for invalid slugs.

### Phase 5: Flagship Showcase Pages Assembly
1. Build `/` (Home) combining `HeroKineticCanvas`, Capabilities Bento Grid, Featured Work showcase, Engineering Process summary, and CTA band.
2. Build `/services`, `/work` (with animated category filtering), `/process`, and `/about` using shared `SectionHeader` and `SpotlightCard` components.
3. Verify visual parity and contrast ratios across both Light and Dark modes at `375px`, `768px`, `1280px`, and `1536px` viewports.

### Phase 6: Contact & Scope Form (`react-hook-form` + `zod` + `shadcn/ui`)
1. Create a shared validation schema in `lib/validations/contact.ts` covering Name, Work Email, Company, Service Type (`web` | `mobile` | `erp` | `full-suite`), Budget Band, Timeline, Project Brief, and an anti-spam honeypot field.
2. Build `components/forms/ContactProjectForm.tsx` using `shadcn/ui` `Form` primitives, toggleable service cards, inline Zod error messages, and loading/success states via `Sonner` toasts.
3. Implement a Next.js Route Handler (`app/api/contact/route.ts`) or Server Action that re-validates payloads with the exact same Zod schema, applies rate limiting, and dispatches transactional emails via Resend (or SMTP).

### Phase 7: Optimization, SEO & Production Launch
1. Configure `app/sitemap.ts`, `app/robots.ts`, dynamic OpenGraph images (`app/opengraph-image.tsx`), and JSON-LD `Organization` schema.
2. Optimize images via `next/image` (AVIF/WebP), audit bundle size, and verify Lighthouse targets (95+ across Performance, Accessibility, Best Practices, and SEO).
3. Connect the repository to Vercel, configure environment variables (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `NEXT_PUBLIC_SITE_URL`), attach your custom domain, and run end-to-end production smoke tests.

---

## 6. Project `README.md`

Save the content below directly as `README.md` in the root of your Next.js repository:

```markdown
# Zenvasol — Official Studio Website

**Zenvasol** is an independent software engineering studio building bespoke **Web Platforms**, **Mobile Applications**, and **Custom ERP Systems**.

This repository contains the official Zenvasol showcase website—engineered with an architectural, futuristic dual-theme UI, custom interactive hero canvas animations, dynamic service and case-study detail pages, and type-safe lead capture.

---

## Key Features

- **Brand-Driven Dual Theme (Light & Futuristic Dark Mode):** Built around Zenvasol's signature **Deep Indigo-Ink (`#182238`)** and **Muted Sage-Green (`#4E8C7D` / `#5EC2A8`)** palette with flicker-free switching via `next-themes`.
- **Interactive Kinetic Hero Canvas:** Custom 60fps HTML5 `<canvas>` background featuring architectural grid nodes and subtle cursor-reactive ribbon splines, with automatic viewport pausing and `prefers-reduced-motion` support.
- **Command Palette (`Cmd+K` / `Ctrl+K`):** Keyboard-first futuristic navigation for jumping between solutions, case studies, theme modes, and quick contact actions.
- **Consistent Dynamic Detail Pages:** Statically pre-rendered dynamic routes for `/services/[slug]` and `/work/[slug]` powered by a single typed content layer and reusable detail templates.
- **Type-Safe Inquiry & Scope Engine:** Multi-option contact form built with `react-hook-form`, `zod`, and `shadcn/ui` with shared client/server validation and `Sonner` toast feedback.
- **Modular Component System:** Clean separation across UI primitives, motion wrappers, layout chrome, and page sections.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) (App Router, Server Components, Metadata API) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (`strict` mode) |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) + CSS Custom Properties |
| **UI Components** | [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives) |
| **Icons** | [Lucide React](https://lucide.dev/) (`strokeWidth={1.5}`) |
| **Animations** | [Framer Motion](https://motion.dev/) + Custom HTML5 Canvas |
| **Forms & Validation** | [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) |
| **Theming** | [next-themes](https://github.com/pacocoursey/next-themes) |
| **Email Delivery** | [Resend](https://resend.com/) (via Next.js Route Handler / Server Action) |

---

## Brand Color System

| Token | Light Mode | Dark Mode | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `#F7F9FA` | `#090E1A` | Base viewport canvas |
| `--card` | `#FFFFFF` | `#10182B` | Elevated bento & glass surfaces |
| `--primary` | `#182238` | `#F1F5F9` | Primary headings & ink |
| `--accent` | `#4E8C7D` | `#5EC2A8` | Interactive accents, CTAs, glow states |
| `--muted-foreground` | `#4B5565` | `#94A3B8` | Supporting copy & metadata |
| `--border` | `#E2E8F0` | `rgba(148, 163, 184, 0.14)` | Structural hairlines |

---

## Project Structure

```text
zenvasol-web/
├── public/
│   ├── brand/                     # SVG logo lockups, favicons, OG assets
│   └── projects/                  # Optimized case study media
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Fonts, ThemeProvider, Header, Footer, Toaster
│   │   ├── globals.css            # Dual-theme CSS tokens & utility layers
│   │   ├── page.tsx               # Home (Kinetic Hero, Bento, Featured Work)
│   │   ├── services/
│   │   │   ├── page.tsx           # Solutions Hub
│   │   │   └── [slug]/page.tsx    # Dynamic Service Detail (Web, Mobile, ERP)
│   │   ├── work/
│   │   │   ├── page.tsx           # Filterable Case Studies Archive
│   │   │   └── [slug]/page.tsx    # Dynamic Case Study Detail
│   │   ├── process/page.tsx       # Engineering Playbook & Delivery Flow
│   │   ├── about/page.tsx         # Studio Philosophy & Tech Radar
│   │   ├── contact/page.tsx       # Interactive Project Scope & Contact Page
│   │   ├── api/contact/route.ts   # Server-side Zod validation & email dispatch
│   │   ├── sitemap.ts             # Dynamic XML sitemap
│   │   └── robots.ts              # Crawler rules
│   ├── components/
│   │   ├── brand/                 # ZenvasolLogo (icon, horizontal, themed)
│   │   ├── ui/                    # shadcn/ui primitives
│   │   ├── layout/                # SiteHeader, SiteFooter, CommandPalette, ThemeToggle
│   │   ├── motion/                # HeroKineticCanvas, RevealMask, SpotlightCard, MagneticButton
│   │   ├── shared/                # SectionHeader, DetailHero, TechStackPills, CTASection
│   │   ├── sections/              # HomeBento, FeaturedWork, ProcessTimeline
│   │   └── forms/                 # ContactProjectForm (RHF + Zod)
│   ├── data/
│   │   ├── services.ts            # Typed Web, Mobile, and ERP service specs
│   │   ├── projects.ts            # Typed case studies & metrics
│   │   └── navigation.ts          # Header, Footer, and Cmd+K routes
│   ├── lib/
│   │   ├── utils.ts               # cn() Tailwind class merge helper
│   │   └── validations/
│   │       └── contact.ts         # Shared client/server Zod schema
│   └── types/
│       └── content.ts             # ServiceItem & CaseStudyItem interfaces
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## Getting Started

### 1. Prerequisites
- **Node.js** `20.x` or later
- **pnpm** (recommended) or `npm`

### 2. Installation

```bash
git clone [https://github.com/](https://github.com/)<your-username>/zenvasol-web.git
cd zenvasol-web
pnpm install
```

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxx
CONTACT_FROM_EMAIL=studio@zenvasol.com
CONTACT_TO_EMAIL=hello@zenvasol.com
```

### 4. Run Development Server

```bash
pnpm dev
```

Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the local Next.js development server with Turbopack |
| `pnpm build` | Builds the optimized production bundle and pre-renders dynamic routes |
| `pnpm start` | Runs the compiled production server locally |
| `pnpm lint` | Runs ESLint and TypeScript checks |
| `pnpm typecheck` | Runs `tsc --noEmit` across the codebase |

---

## Managing Dynamic Content

### Adding a New Case Study
1. Open `src/data/projects.ts`.
2. Append a new `CaseStudyItem` object with a unique `slug`, `category` (`"web" | "mobile" | "erp"`), `metrics`, `architectureSummary`, `techStack`, and media paths.
3. The project automatically appears on `/work`, becomes filterable by category, and generates a static detail route at `/work/<slug>` via `generateStaticParams()`.

### Adding or Updating a Service
1. Open `src/data/services.ts`.
2. Edit or add a `ServiceItem` entry (`web-engineering`, `mobile-apps`, `custom-erp`, etc.).
3. Both `/services` and `/services/<slug>` update automatically while keeping consistent layouts and SEO metadata.

---

## Performance & Accessibility Checklist

- **Reduced Motion:** `HeroKineticCanvas` and Framer Motion primitives honor `prefers-reduced-motion: reduce`.
- **Keyboard Navigation:** Full focus-visible ring tokens and `Cmd+K` quick palette support.
- **Core Web Vitals:** Canvas rendering pauses off-screen; images use `next/image` with explicit dimensions; zero layout shift on theme hydration.
- **Security:** Contact endpoint validates payloads with Zod on the server, strips unknown fields, and includes honeypot spam protection.

---

## Deployment

Deploy directly to [Vercel](https://vercel.com/):
1. Push your repository to GitHub.
2. Import the project in Vercel and add the production environment variables from `.env.local`.
3. Assign your custom domain (e.g., `zenvasol.com`) and verify SSL and sitemap indexing at `/sitemap.xml`.

---

## License

© Zenvasol. All rights reserved.
```