# Najish Anjum — AI/ML, Full-Stack & Web3 Developer Portfolio

> Personal engineering portfolio for **Md Najish Anjum** (`<NA />`) — B.Tech CSE (AI & ML), Team Lead at **Team ILM Tech**, Co-Founder at **Ajinava Edge**, and **Stellar India Ambassador**.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core Runtime & UI** | React 18, TypeScript 5, Vite 5 (SWC), React Router DOM v6 |
| **Styling & Design System** | Tailwind CSS 3, CSS Custom Properties, shadcn/ui, Radix UI Primitives |
| **Animation & Motion** | GSAP 3 + ScrollTrigger, Framer Motion 12, HTML5 Canvas Particle Engine |
| **Typography & Icons** | Space Grotesk, Inter, DM Serif Display, Manrope, JetBrains Mono, Lucide Icons, React Icons (`si`, `vsc`) |
| **Backend & AI Services** | Supabase Edge Functions (`na-chatbot`, `najish-ai`, `weather`, `send-contact-email`, `certificate-action`) |
| **State, Data & Export** | TanStack React Query, GitHub Contributions API, `html2canvas`, `jsPDF`, `react-markdown` |

---

## System Architecture

The application is structured as a layered single-page React + TypeScript architecture backed by serverless Supabase Edge Functions and real-time client telemetry.

```mermaid
flowchart TB
    subgraph Root["Root Shell (src/App.tsx)"]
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
│   ├── images/                      # Profile & ambient media assets
│   └── resume/                      # Najish_Anjum_Resume.pdf
├── src/
│   ├── assets/                      # Project backgrounds, event badges & certificates
│   ├── components/
│   │   ├── ui/                      # Radix / shadcn-ui component primitives
│   │   ├── CinematicBackground.tsx  # Continuous #050505 atmosphere & cursor spotlight
│   │   ├── ParticleField.tsx        # Responsive GPU-friendly Canvas starfield
│   │   ├── ScrollProgressBar.tsx    # Top viewport reading progress indicator
│   │   ├── PageTransition.tsx       # Route enter/exit blur-glide wrapper
│   │   ├── ScrollSectionChoreography.tsx # GSAP ScrollTrigger section-wise reveals
│   │   ├── Hero.tsx                 # Minimal hero, live telemetry & count-up metrics
│   │   ├── About.tsx                # Bio narrative & 4 core engineering pillars
│   │   ├── Projects.tsx             # Selected AI, Web3 & Full-Stack projects
│   │   ├── Experience.tsx           # Chronological roles & grouped OSS/Campus card
│   │   ├── TechStack.tsx            # Pure-black tech stack section
│   │   ├── TechStackMarquee.tsx     # Seamless LTR infinite monochrome logo strip
│   │   ├── GitHubActivity.tsx       # Contribution heatmap & streak dashboard
│   │   ├── BadgesCarousel3D.tsx     # Interactive 3D perspective pass carousel
│   │   ├── NAChatBot.tsx            # Persistent AI assistant with SSE streaming
│   │   ├── NajishAI.tsx             # Interactive voice AI integration
│   │   ├── VisitingCard.tsx         # Exportable digital card (PDF / PNG)
│   │   └── Contact.tsx              # Direct transmission form & social links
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
│   └── index.css                    # Design tokens, typography & marquee keyframes
└── supabase/functions/              # Serverless Edge Functions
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
