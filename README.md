# Najish Anjum — AI/ML, Full-Stack & Web3 Developer Portfolio

> Personal engineering portfolio for **Md Najish Anjum** (`<NA />`) — B.Tech CSE (AI & ML), Team Lead at **Team ILM Tech**, Co-Founder at **Ajinava Edge**, and **Stellar India Ambassador**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core Runtime & UI** | React 18, TypeScript 5, Vite 5 (SWC), React Router DOM v6 |
| **PWA & Offline Support** | Web App Manifest (`manifest.webmanifest`), Custom Service Worker (`sw.js`), Offline Fallback (`offline.html`), Safe-Area & Standalone Install Flow |
| **Styling & Design System** | Tailwind CSS 3, CSS Custom Properties (Dark + Swiss Editorial Light Theme), shadcn/ui, Radix UI Primitives |
| **Animation & Motion** | GSAP 3 + ScrollTrigger, Framer Motion 12, HTML5 Canvas Particle Engine |
| **Typography & Icons** | Space Grotesk, Inter, DM Serif Display, Manrope, JetBrains Mono, Anton, Lucide Icons, React Icons (`si`, `vsc`) |
| **Backend & AI Services** | Supabase Edge Functions (`na-chatbot`, `najish-ai`, `weather`, `send-contact-email`, `certificate-action`) |
| **Deployment & Hosting** | Vercel (`vercel.json` SPA rewrites + Service Worker & Manifest headers) |
| **State, Data & Export** | TanStack React Query, GitHub Contributions API, `html2canvas`, `jsPDF`, `react-markdown` |

---

## System Architecture

The application is structured as a layered single-page React + TypeScript architecture backed by serverless Supabase Edge Functions and real-time client telemetry.

```mermaid
flowchart TB
    subgraph Root["Root Shell (src/App.tsx)"]
        Theme["ThemeProvider (Dark #050505 / Light #FAFAF8 + dynamic theme-color)"]
        PWA["PWAProvider + PWAOverlays (SW Lifecycle, Install Prompt, Update Toast)"]
        Progress["ScrollProgressBar (Framer useScroll)"]
        Bg["CinematicBackground + ParticleField (Canvas 2D + GSAP)"]
        Bot["NAChatBot (Persistent Fixed AI Assistant + NajishAI Voice)"]
    end

    subgraph Router["Animated Route Layer (AnimatePresence + PageTransition)"]
        Home["/ -> Index.tsx"]
        Hack["/hackathons -> Hackathons.tsx"]
        Cert["/certificates -> Certificates.tsx"]
        Res["/resume -> Resume.tsx"]
        NotFound["* -> NotFound.tsx"]
    end

    subgraph HomeSections["Landing Sections (ScrollSectionChoreography)"]
        Hero["Hero (GSAP Timeline + Live Telemetry + Count-Up Metrics)"]
        About["About & Core Pillars"]
        Projects["Projects Showcase (Dual Slide + Video/Image Previews)"]
        Exp["Experience Timeline (01..08 Unified Cards + Lightbox)"]
        Tech["TechStack (Pure-Black LTR Monochrome Logo Marquee)"]
        GitHub["GitHubActivity (1,491-Commit Matrix + Streak Dashboard)"]
        Media["FeaturedVideo · Gallery · Devcon8India · Testimonials · VisitingCard · Contact"]
    end

    subgraph Edge["Supabase Edge Functions (supabase/functions/)"]
        FnChat["na-chatbot (SSE Streaming)"]
        FnVoice["najish-ai (Voice AI)"]
        FnWeather["weather (Geolocation Telemetry)"]
        FnEmail["send-contact-email"]
        FnCert["certificate-action (Likes & Ratings)"]
    end

    Home --> HomeSections
    Hero --> FnWeather
    Bot --> FnChat
    Bot --> FnVoice
    Cert --> FnCert
    Media --> FnEmail
```

### Project Directory Structure

```text
najish-portfolio/
├── public/
│   ├── docs/                        # Portfolio & README preview screenshots
│   ├── icons/                       # Branded 192x192, 512x512 & maskable PWA icons
│   ├── images/                      # Profile & ambient media assets
│   ├── resume/                      # Najish_Anjum_Resume.pdf
│   ├── apple-touch-icon.png         # 180x180 iOS Home Screen icon
│   ├── manifest.webmanifest         # PWA manifest (standalone, theme & icons)
│   ├── offline.html                 # Theme-aware branded offline fallback page
│   └── sw.js                        # Service worker (shell, assets & safe bypasses)
├── src/
│   ├── assets/                      # Project visuals, event photos, badges & certs
│   ├── components/
│   │   ├── ui/                      # Radix / shadcn-ui component primitives
│   │   ├── CinematicBackground.tsx  # Continuous #050505 / #FAFAF8 atmosphere & spotlight
│   │   ├── ParticleField.tsx        # Responsive GPU-friendly Canvas starfield
│   │   ├── ScrollProgressBar.tsx    # Top viewport reading progress indicator
│   │   ├── PageTransition.tsx       # Route enter/exit blur-glide wrapper
│   │   ├── ScrollSectionChoreography.tsx # GSAP ScrollTrigger section-wise reveals
│   │   ├── Hero.tsx                 # Minimal hero, live telemetry & count-up metrics
│   │   ├── About.tsx                # Bio narrative & 4 core engineering pillars
│   │   ├── Projects.tsx             # Selected AI, Web3 & Full-Stack projects
│   │   ├── Experience.tsx           # Chronological roles & grouped OSS/Campus card
│   │   ├── TechStack.tsx            # Tech stack section (dark/light aware)
│   │   ├── TechStackMarquee.tsx     # Seamless LTR infinite logo strip (tap to color)
│   │   ├── GitHubActivity.tsx       # Contribution heatmap & streak dashboard
│   │   ├── Gallery.tsx              # 168-photo 4-row marquee (B&W -> color on hover/tap)
│   │   ├── BadgesCarousel3D.tsx     # Interactive 3D perspective pass carousel
│   │   ├── NAChatBot.tsx            # Persistent AI assistant with SSE streaming
│   │   ├── NajishAI.tsx             # Interactive voice AI integration
│   │   ├── PWAOverlays.tsx          # Deployment update toast & iOS install modal
│   │   ├── ThemeToggle.tsx          # Animated dark/light theme switcher
│   │   ├── VisitingCard.tsx         # Exportable digital card (PDF / PNG)
│   │   └── Contact.tsx              # Direct transmission form & social links
│   ├── context/
│   │   ├── PWAContext.tsx           # SW registration, install prompt & update state
│   │   └── ThemeContext.tsx         # Global dark/light state + theme-color meta sync
│   ├── hooks/
│   │   └── useGitHubContributions.ts # Live API + calibrated 1,491-commit streak model
│   ├── integrations/supabase/       # Typed Supabase client
│   ├── pages/
│   │   ├── Index.tsx                # Primary portfolio landing page
│   │   ├── Hackathons.tsx           # Dedicated hackathon & sprint archive
│   │   ├── Certificates.tsx         # Certificates marquee & 3D Badges carousel
│   │   ├── Resume.tsx               # Embedded PDF viewer & download page
│   │   └── NotFound.tsx             # Custom 404 protocol view
│   ├── App.tsx                      # Root providers, global background, routes & chatbot
│   └── index.css                    # Design tokens, typography, theme & safe-area CSS
├── supabase/functions/              # Serverless Edge Functions
└── vercel.json                      # Vercel SPA rewrites + PWA cache headers
```

---

## Visual Showcase

### 1. Hero Metrics & Monochrome Telemetry
![Hero Metrics Strip](public/docs/hero-metrics.png)

### 2. Persistent AI Assistant (`NA ChatBot` + `NajishAI`)
Mounted at the root router layer (`src/App.tsx`) so the assistant button remains accessible across every route and scroll position from top to bottom.

![NA ChatBot Interface](public/docs/na-chatbot.png)

### 3. Certifications & Interactive Ratings (`/certificates`)
![Certificates Showcase](public/docs/certificates-showcase.jpg)

### 4. 3D Badges & Hacker Passes Carousel
![3D Badges & Passes Carousel](public/docs/badges-carousel-3d.jpg)

### 5. Hackathons & Builder Experiences (`/hackathons`)
![Hackathons Grid](public/docs/hackathons-grid.jpg)

---

## Key Engineering Highlights

- **Continuous Monochrome Canvas & Spotlight (`CinematicBackground` + `ParticleField`)**: Fixed `#050505` backdrop with subtle HTML5 Canvas starfield particles, `visibilitychange` tab pause optimization, `prefers-reduced-motion` support, and a zero-re-render `lerp`-smoothed desktop cursor spotlight.
- **GSAP Scroll Choreography (`ScrollSectionChoreography`)**: Section dividers sweep into view while eyebrows, headings, copy, and cards reveal sequentially on scroll via `ScrollTrigger`.
- **Seamless Left-to-Right Tech Stack Marquee (`TechStackMarquee`)**: Pure `#000000` horizontal showcase of 39 deduplicated technologies (AI/ML, Languages, Frontend, Backend, Databases, DevOps & Cloud, Tools, Web3) with desktop hover pause and dark tooltips.
- **Live GitHub Streak & Contribution Matrix (`GitHubActivity`)**: Queries live contribution data with deterministic fallback calibrated to **1,491 contributions**, computing Current Streak, Longest Streak, and Active Days dynamically.
- **Global Persistent AI Chatbot (`NAChatBot`)**: Streams responses via Server-Sent Events (`na-chatbot` Edge Function), renders Markdown replies, includes quick-prompt chips and `NajishAI` voice mode, and stays fixed across all pages.
- **Exportable Visiting Card (`VisitingCard`)**: Generates downloadable PNG and A4 PDF digital cards directly in the browser using `html2canvas` and `jsPDF`.
- **Dual Theme System (`ThemeContext`)**: Preserves the cinematic `#050505` dark identity while supporting a Swiss editorial `#FAFAF8` light theme with persisted user preference and live `<meta name="theme-color">` synchronization.
- **Monochrome Photo Gallery (`Gallery`)**: Showcases 168 event & community photos across 4 continuous alternating marquee rows (`MOVING STREAM`) and a full grid (`ALL (168)`), rendering monochrome by default and revealing true color on hover or tap.

---

## Progressive Web App (PWA) Architecture

The portfolio ships as an installable, Vercel-compatible PWA with zero extra runtime dependencies:

| Feature | Implementation |
| :--- | :--- |
| **Web App Manifest** | [public/manifest.webmanifest](public/manifest.webmanifest) — `name: "Najish Anjum Portfolio"`, `short_name: "Najish"`, `display: "standalone"`, `theme_color: "#050505"`, `background_color: "#050505"` |
| **Icons & Apple Touch** | `192x192`, `512x512`, `maskable` (`192x192` & `512x512` in `public/icons/`), plus `180x180` `/apple-touch-icon.png` |
| **Caching Strategy (`public/sw.js`)** | **Cache-First** for immutable Vite `/assets/*.js` & `*.css` + icons · **Network-First** with cached shell / `/offline.html` fallback for navigations · **Stale-While-Revalidate** (capped at 80 entries) for same-origin static images & Google Fonts |
| **Safe Network Exclusions** | Never intercepts or caches non-`GET`, `Range` requests, `Authorization` headers, `.mp4`/`.webm`/`.pdf`, `.supabase.co`, `/functions/`, `/rest/`, `/auth/`, `/storage/`, `/api/`, or `/_vercel/` |
| **Deployment Updates** | `vercel.json` serves `/sw.js` with `Cache-Control: no-cache, no-store, must-revalidate` + `Service-Worker-Allowed: /`; `PWAContext` surfaces an **Update Available -> Reload** toast via `SKIP_WAITING` |
| **Install Flow & Safe Areas** | Captures `beforeinstallprompt` for Desktop/Android, displays an iOS Safari **Add to Home Screen** guide modal, hides the install button automatically in standalone mode, and applies `env(safe-area-inset-*)` padding for notched devices |

### Installing the App

- **Android (Chrome / Edge)**: Open **https://najishanjum-portfolio.vercel.app/** and tap the **Install (`↓`)** button in the navbar (or **INSTALL APP** in the mobile menu) → **Install**.
- **iOS / iPadOS (Safari)**: Open in **Safari**, tap **Share** → **Add to Home Screen** → **Add** (or tap the navbar `↓` button for step-by-step prompts).
- **Desktop (Chrome / Edge)**: Click the navbar **Install (`↓`)** icon or the browser address-bar install button → **Install**.

*(Note: PWA features require HTTPS in production or `vite preview` locally; Service Workers do not cache during `vite dev` HMR and browsers hide install prompts in Incognito/Private windows.)*

---

## Routes

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | `Index` | Full portfolio landing experience (Hero, About, Projects, Experience, Tech Stack, GitHub Matrix, Gallery, Testimonials, Visiting Card, Contact) |
| `/hackathons` | `Hackathons` | Full archive of national & global hackathons, sprints, and builder events |
| `/certificates` | `Certificates` | Auto-scrolling certificate strip with Supabase likes/ratings + 3D Badges & Passes carousel |
| `/resume` | `Resume` | Embedded PDF resume viewer with external open & direct download |
| `*` | `NotFound` | Custom 404 fallback page |

---

## Local Development & Build

### Prerequisites
- **Node.js** `>= 18`
- **npm** (or Bun)

### Environment Variables
Create a `.env` file in `najish-portfolio/` (already configured if pulling existing workspace settings):

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

### Commands

```sh
# 1. Navigate to the project directory
cd najish-portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server (http://localhost:8080)
npm run dev

# 4. Type-check and build for production
npx tsc --noEmit
npm run build

# 5. Preview the production bundle locally
npm run preview
```

---

## Author

**Md Najish Anjum**
- GitHub: [@Najishanjum](https://github.com/Najishanjum)
- LinkedIn: [Md Najish Anjum](https://www.linkedin.com/in/md-najish-anjum-044078328)
- X / Twitter: [@Najish_anjum](https://x.com/Najish_anjum?s=09)
- Email: `najishanjum058@gmail.com`
Built by Najish
