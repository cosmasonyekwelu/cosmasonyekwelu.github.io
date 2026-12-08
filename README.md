# Cosmas Onyekwelu — Personal Portfolio (`cosmasonyekwelu.com`)

A zero-framework, GitHub-Pages-native **"Execution Desk"** portfolio crafted with plain **HTML5**, modern **CSS3** (custom properties, CSS Grid, Container Queries, `:has()`, `clamp()`, View Transitions), and modular **vanilla JavaScript (ES Modules)**—zero npm build step, zero bundlers, zero runtime framework bloat.

---

## Highlights

- **Zero-Framework Speed:** Total first-load asset weight under `150 KB` (optimized `35 KB` WebP portrait, crisp architectural preview plates, zero heavy vendor libraries).
- **Live Desk Telemetry:** Real-time Lagos (`WAT · UTC+1`) clock, `DESK: OPEN` availability signal, interactive 2D Canvas liquidity/signal visualizer, and live CORS-native **BTC/USDT** market ticker racing Bitstamp, CoinGecko, and CoinPaprika.
- **Live Execution Desk Simulator (Signature Interaction):** Interactive 3-lane pipeline simulator (**AI Automation & Agents**, **Product Engineering**, **Trading Systems**) with animated step execution, inspectable node specs, formatted JSON payloads, and live BTC/USDT spot injection.
- **Hash-Linkable Case Studies (`#zura-crm`, etc.):** Institutional Order-Book Ledger with hover preview plates opening into a full-screen, focus-trapped Case Study overlay powered by the History API and native View Transitions API.
- **Project-Linked Stack Matrix:** Filter across all 5 disciplines (`Backend`, `AI & Automation`, `Frontend`, `Databases`, `Tools`) or highlight by project.
- **Automated Substack Feed + 100 Days of Building with AI Tracker:** Scheduled GitHub Actions workflow syncs `posts.json` from `cosmasonyekwelu.substack.com/feed`; interactive countdown & 30-product opening sprint board launches **January 1, 2027**.
- **Focus-Trapped Command Palette (`Cmd/Ctrl + K`):** Instant search across navigation, case studies, copy email, resume shortcut, and Dark (*Night Desk*) / Light (*Broadsheet Ledger*) theme toggle (defaults to `prefers-color-scheme`, persists in `localStorage`).

---

## Project Structure

```text
/
├── index.html                           # Semantic HTML5, SEO/OG tags, JSON-LD Person schema
├── data.js                              # Single editable data file for ALL portfolio content
├── posts.json                           # Live Substack feed snapshot (auto-updated by GitHub Actions)
├── CNAME                                # cosmasonyekwelu.com
├── robots.txt                           # Search crawler directives
├── sitemap.xml                          # Canonical sitemap
├── .github/workflows/update-substack.yml # Scheduled RSS -> posts.json workflow
├── css/
│   ├── tokens.css                       # Dark/light color palettes, fluid type scale, motion tokens
│   ├── base.css                         # Reset, accessibility focus states, skip link, reveals, reduced motion
│   ├── components.css                   # Buttons, plates, command palette, case overlay, cursor, toast
│   └── sections.css                     # Responsive mobile-first layout for every section
├── js/
│   ├── main.js                          # ES module entry point
│   ├── theme.js                         # prefers-color-scheme + localStorage theme toggle
│   ├── market.js                        # Live CORS-native BTC/USDT feed (Bitstamp / CoinGecko / CoinPaprika)
│   ├── hero-canvas.js                   # Zero-reflow 2D canvas liquidity visualizer
│   ├── simulator.js                     # Interactive 3-lane Live Execution Desk Simulator
│   ├── work.js                          # Order-Book ledger, hover plate, hash routing & View Transitions overlay
│   ├── stack.js                         # Interactive 5-layer & project-linked Stack Matrix
│   ├── writing.js                       # posts.json loader + 100 Days / 30 Products countdown & board
│   ├── contact.js                       # Copy email, Formspree/Web3Forms fetch, honeypot & mailto fallback
│   ├── command-palette.js               # Cmd/Ctrl+K blotter with focus trap & keyboard nav
│   ├── cursor.js                        # Fine-pointer desktop context-aware cursor
│   ├── motion.js                        # Lagos clock, mobile menu, reveals, magnetic buttons
│   └── utils.js                         # HTML escaping, clipboard, toast, focus trap helpers
└── assets/
    ├── images/
    │   ├── cosmas-portrait.webp         # Optimized 35KB WebP portrait (+ .jpg fallback)
    │   └── og-card.png                  # Static 1200x630 Open Graph card
    └── favicon/                         # SVG, 32x32 PNG, and 180x180 Apple Touch icons
```

---

## Local Preview (No Build Step)

Because ES modules load via HTTP, serve the folder locally with any static server:

```bash
# Python 3 (built into most systems)
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

---

## How to Customize Content (Edit `data.js` Only)

### 1. Add a Project or Fill an Open AI Slot
1. Open `data.js` and find `export const PROJECTS`.
2. Edit slot `04` (`ai-lead-ops-agent`) or `05` (`otc-desk-alert-agent`), or add a new object with a unique `slug`.
3. Set `status: "LIVE"`, `isPlaceholder: false`, add your `liveUrl` (and optional `repoUrl`), and update `caseStudy`.
4. Your new project automatically appears in the Order-Book Ledger, Stack Matrix filters, `⌘K` Command Palette, and becomes directly linkable at `https://cosmasonyekwelu.com/#<slug>`.

### 2. Wire Up the Contact Form (Formspree or Web3Forms)
1. Create a free form at [formspree.io](https://formspree.io/) routed to `onyecosmas@gmail.com`.
2. In `data.js`, replace:
   ```js
   export const CONTACT_FORM_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID";
   ```
   with your real endpoint URL (or use `https://api.web3forms.com/submit` and set `WEB3FORMS_ACCESS_KEY`).
3. Until configured, the form validates cleanly and provides a pre-filled `mailto:` fallback.

### 3. Update "100 Days of Building with AI" Progress
Open `data.js` → `export const CHALLENGE`:
- Increment `completedDays`.
- For each shipped day in `sprintSlots`, update `status: "shipped"`, `title`, and `url`.

### 4. Attach Your Resume PDF
Drop your PDF into `assets/Cosmas-Onyekwelu-Resume.pdf` and set `resumeUrl: "./assets/Cosmas-Onyekwelu-Resume.pdf"` inside `SITE` in `data.js`.

---

## How the Automated Substack RSS Workflow Works

GitHub Pages is static, so `.github/workflows/update-substack.yml` runs automatically **every 6 hours** (and manually via **Actions → Sync Substack RSS Feed → Run workflow**):
1. Fetches `https://cosmasonyekwelu.substack.com/feed` using Node 20's built-in `fetch`.
2. Decodes HTML entities, extracts the latest posts, and writes `posts.json`.
3. Commits and pushes `posts.json` only when new posts are published.

> Make sure **Repository Settings → Actions → General → Workflow permissions** is set to **Read and write permissions** so the action can commit `posts.json`.

---

## Deploying to GitHub Pages (`cosmasonyekwelu.com`)

1. Push `redesign/static-portfolio` to GitHub and merge into `master` via Pull Request.
2. In GitHub **Settings → Pages**:
   - **Source:** Deploy from a branch → `master` / `/ (root)`.
   - **Custom domain:** `cosmasonyekwelu.com` (already defined in `CNAME`).
   - Enable **Enforce HTTPS**.
3. GitHub Pages automatically publishes the site at `https://cosmasonyekwelu.com/` within ~1–2 minutes with zero build tools required.

---

© 2026 Cosmas Onyekwelu
