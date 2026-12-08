# Cosmas Onyekwelu — Personal Portfolio (`cosmasonyekwelu.com`)

A custom **Execution Desk** portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lenis**, and **GSAP ScrollTrigger**—designed to reflect the intersection of backend-leaning full-stack engineering, AI automation & agents, and active OTC crypto trading.

---

## Key Features
- **Live Execution Desk Simulator:** Interactive 3-lane workflow trace (`AI Automation & Agents`, `Product Engineering`, `Trading Systems`) with animated node execution, inspectable JSON payloads, and live latency logs.
- **Order-Book Project Ledger & Full Case Studies (`/work/[slug]`):** Structured `Problem → What I Built → Architecture & Stack → Outcome` pages with bespoke visual preview plates and open slots ready for upcoming AI builds.
- **Project-Linked Stack Matrix:** Filter technologies by layer (`Backend`, `AI & Automation`, `Frontend`, `Databases`, `Tools`) or highlight by project.
- **Writing & Public Challenge Hub:** Live Substack RSS integration (ISR revalidated hourly, with graceful fallback previews) paired with an interactive **"100 Days of Building with AI"** tracker & countdown to the **30 Products in 30 Days** sprint starting **January 1, 2027**.
- **Command Palette (`Cmd/Ctrl + K`):** Instant navigation, case-study search, one-click email copy, theme switch, and resume action.
- **Dual Considered Themes:** *Night Desk* (dark obsidian + signal emerald) and *Broadsheet Ledger* (warm paper + deep emerald), WCAG AA contrast verified.
- **Real Contact Dispatch (`/api/contact`):** Zod validation, honeypot spam trap, sliding-window rate limiting, and Resend email delivery.
- **SEO & Accessibility:** Canonical `https://cosmasonyekwelu.com`, dynamic OpenGraph image (`opengraph-image.tsx`), SVG/PNG monogram icon (`icon.tsx`), JSON-LD `Person` schema, `sitemap.ts`, `robots.ts`, skip link, keyboard navigation, and `prefers-reduced-motion` support.

---

## Local Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your Resend credentials:
```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
CONTACT_TO_EMAIL=onyecosmas@gmail.com
CONTACT_FROM_EMAIL=Cosmas Portfolio <onboarding@resend.dev>
NEXT_PUBLIC_SITE_URL=https://cosmasonyekwelu.com
```
> Note: Locally without `RESEND_API_KEY`, `/api/contact` still validates submissions and returns a safe `dev-preview` confirmation so you can test the UX end-to-end.

### 3. Run the development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

---

## Managing Content Without Touching Components

All portfolio content lives inside typed files under `src/data/`:

| What to update | File |
|---|---|
| Identity, bio phases, availability status, email, resume PDF path, social links | `src/data/site.ts` |
| Projects & full case studies (including the 2 reserved AI/automation slots) | `src/data/projects.ts` |
| Tech stack & project cross-links | `src/data/stack.ts` |
| Interactive Execution Simulator lanes & payloads | `src/data/workflows.ts` |
| "100 Days of Building with AI" & 30-product sprint progress | `src/data/challenge.ts` |
| Substack RSS config & fallback post previews | `src/data/posts.ts` |

### How to Add a New Project (or Fill an Open AI Slot)
1. Open `src/data/projects.ts`.
2. Either edit slot `04` (`ai-lead-ops-agent`) / slot `05` (`otc-desk-alert-agent`) OR append a new `Project` object to the `projects` array.
3. Set `status: "LIVE"`, remove `isPlaceholder: true`, add your `liveUrl` (and optional `repoUrl`), and fill out the `caseStudy` fields (`problem`, `whatIBuilt`, `architectureNotes`, `outcome`, `highlights`).
4. Optionally add the project's `slug` into matching tools in `src/data/stack.ts` so the Stack Matrix highlights your project automatically.
5. Next.js automatically generates `/work/<slug>` and adds it to `sitemap.xml` on the next build.

### How to Update the 100 Days of Building with AI Tracker
1. Open `src/data/challenge.ts`.
2. Increment `completedDays` and update any day entry inside `sprintSlots` with `status: "shipped"`, your product `title`, `lane`, and optional `url`.

### How to Add Your Resume PDF
1. Place your PDF at `public/Cosmas-Onyekwelu-Resume.pdf`.
2. In `src/data/site.ts`, update `resumeUrl: "/Cosmas-Onyekwelu-Resume.pdf"`. The `⌘K` Command Palette automatically switches from "Request Resume" to opening your PDF.

---

## Deploying to Vercel

1. Push the `redesign/portfolio-v2` branch to GitHub (or merge it into `master` when ready).
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Add environment variables in **Project Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL=onyecosmas@gmail.com`
   - `CONTACT_FROM_EMAIL` (verify `cosmasonyekwelu.com` in Resend for custom sender addresses like `desk@cosmasonyekwelu.com`)
   - `NEXT_PUBLIC_SITE_URL=https://cosmasonyekwelu.com`
4. Attach your custom domain `cosmasonyekwelu.com` in **Project Settings → Domains** and update your DNS records (A / CNAME) from GitHub Pages to Vercel.

---

© 2026 Cosmas Onyekwelu
