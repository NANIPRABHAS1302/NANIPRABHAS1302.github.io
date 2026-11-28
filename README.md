# Nani (Pyadhindi Lakshmi Narasimha Reddy) — Portfolio

Personal portfolio website built for free static hosting on GitHub Pages (`https://naniprabhas1302.github.io`).

## Tech Stack
- **Semantic HTML5** with Open Graph / Twitter metadata, JSON-LD `Person` schema, and inline SVG favicon
- **Modern CSS3** with CSS custom properties, Grid, Flexbox, subtle glassmorphism, persisted Dark/Light themes, and `prefers-reduced-motion` support
- **Vanilla JavaScript** (zero build step, zero external runtime dependencies)
- **Single Source of Truth** in [`js/data.js`](js/data.js)

## Folder Structure
```text
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
├── assets/
│   ├── .gitkeep
│   ├── profile.jpg        # Add your circular profile photo here
│   ├── resume.pdf         # Add your downloadable resume PDF here
│   └── projects/
│       └── .gitkeep
├── sitemap.xml
├── robots.txt
└── README.md
```

## Setup Before Pushing to GitHub Pages
1. **Add personal assets:**
   - Place your profile photo at `assets/profile.jpg` (if omitted, the UI automatically falls back to an `NR` monogram avatar).
   - Place your resume PDF at `assets/resume.pdf`.
2. **Activate Contact Form (Formspree):**
   - Create a free form on [Formspree](https://formspree.io/) and replace `YOUR_FORMSPREE_ID` in `js/data.js` (`profile.formspreeEndpoint`).
3. **Preview locally:**
   ```bash
   python -m http.server 8000
   ```
   Open `http://localhost:8000` in your browser.
4. **Deploy to GitHub Pages:**
   - Commit and push to the `main` branch of `NANIPRABHAS1302/NANIPRABHAS1302.github.io`.
   - In repository **Settings → Pages**, ensure source is set to `Deploy from a branch` (`main` / `/ (root)`).
