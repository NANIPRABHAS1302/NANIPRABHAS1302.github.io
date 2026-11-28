# Nani (Pyadhindi Lakshmi Narasimha Reddy) — Portfolio

Personal portfolio website built for free static hosting on GitHub Pages (`https://naniprabhas1302.github.io`).

## Tech Stack & Highlights
- **Semantic HTML5 + SEO:** Open Graph (`og:title`, `og:description`, `og:image`), Twitter Card tags, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, and inline SVG favicon.
- **Modular Vanilla ES Modules & CSS3 (Zero Build Step):**
  - **Phase 1 — One UI Live Weather + Time Card** ([js/weather.js](js/weather.js), [css/weather.css](css/weather.css)): Open-Meteo 12h/48h forecast, SVG temperature sparkline, live digital clock, `localStorage` caching, and animated Canvas/CSS weather scenes that pause off-screen and on hidden tabs.
  - **Phase 2 — Animated GitHub Sidebar** ([js/sidebar.js](js/sidebar.js), [css/sidebar.css](css/sidebar.css)): Fixed 280px desktop sidebar, collapsible tablet rail, mobile bottom drawer, official MIT Octicons GitHub mark with 3D parallax, original animated SVG floating tech-island, 1h cached live GitHub stats, and sliding crimson scroll-spy indicator.
  - **Phase 3 — Interactive Project Architecture Diagrams** ([js/architecture.js](js/architecture.js), [css/architecture.css](css/architecture.css), [data/architectures/](data/architectures/)): Single-source-of-truth JSON schemas powering both interactive pan/zoom/path-trace modals and automated pure CSS/SMIL animated GitHub README SVGs via [tools/make_architecture_svg.mjs](tools/make_architecture_svg.mjs).
  - **Live GitHub Engineering Metrics & Daily Commit Visualizer** ([js/main.js](js/main.js)): Live GitHub totals, 52-week interactive heatmap with hover tooltips, 30-day commit bar chart, and embedded 3D `github-metrics.svg`.

## Folder Structure
```text
├── index.html
├── css/
│   ├── style.css
│   ├── weather.css
│   ├── sidebar.css
│   └── architecture.css
├── js/
│   ├── data.js                 # Single source of truth for profile & content
│   ├── main.js
│   ├── weather.js
│   ├── sidebar.js
│   └── architecture.js
├── data/architectures/*.json   # Single source of truth for all 6 project flows
├── docs/architectures/*/       # Generated pure CSS/SMIL SVGs & Mermaid fallbacks
├── tools/
│   ├── make_architecture_svg.mjs
│   ├── architecture-workflow.yml
│   └── bootstrap_architecture_repos.ps1
├── assets/
│   ├── banner.jpg
│   ├── sukuna-full.jpg
│   ├── profile.jpg             # Optional: add your headshot (falls back to NR monogram)
│   ├── mascot.png              # Optional: add a custom floating-island mascot
│   └── resume.pdf              # Optional: add your downloadable resume PDF
├── sitemap.xml
├── robots.txt
└── README.md
```

## Customization & Power-User Notes
1. **Add Personal Assets:**
   - Drop your headshot at `assets/profile.jpg` (automatically falls back to `NR` monogram if missing) and your resume at `assets/resume.pdf`.
   - Drop an optional transparent PNG mascot at `assets/mascot.png` to animate it automatically on the sidebar's floating tech-island.
2. **Preview Any Animated Weather Scene:**
   - Append `?weather=storm`, `?weather=rain`, `?weather=snow`, `?weather=clear`, `?weather=night`, or `?weather=fog` to the portfolio URL (e.g. `https://naniprabhas1302.github.io/?weather=storm`).
3. **Bootstrap Animated Architecture SVGs Across GitHub Project Repos:**
   - Ensure GitHub CLI (`gh`) is authenticated (`gh auth status`), then run:
     ```powershell
     pwsh tools/bootstrap_architecture_repos.ps1
     ```
   - Or regenerate a single project's pure CSS/SMIL SVG + Mermaid file locally:
     ```bash
     node tools/make_architecture_svg.mjs data/architectures/tracerecover.json docs/architectures/tracerecover
     ```
4. **Activate Contact Form (Formspree):**
   - Replace `YOUR_FORMSPREE_ID` in `js/data.js` (`profile.formspreeEndpoint`).
