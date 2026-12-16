#!/usr/bin/env node
/**
 * Builds all 6 engineering case-study pages (projects/<slug>/index.html),
 * both publication pages (research/<slug>/index.html), the printable ATS resume (resume/index.html),
 * and updates sitemap.xml from the single source of truth in data/.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BASE_URL = "https://naniprabhas1302.github.io";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const profile = JSON.parse(fs.readFileSync(path.join(ROOT, "data/profile.json"), "utf8"));
const template = fs.readFileSync(path.join(ROOT, "projects/_template.html"), "utf8");
const projectFiles = fs.readdirSync(path.join(ROOT, "data/projects")).filter((f) => f.endsWith(".json")).sort();
const projects = projectFiles.map((f) => JSON.parse(fs.readFileSync(path.join(ROOT, "data/projects", f), "utf8")));

/* 1. Generate 6 Case Study Pages */
for (const p of projects) {
  const medicalBanner = p.medicalDisclaimer
    ? `<div class="medical-disclaimer" role="note" aria-label="Medical Prototype Disclaimer"><strong>Medical Prototype Disclaimer:</strong> Research prototype only — not a certified medical device and not intended for clinical or medical advice.</div>`
    : "";

  const extraCta = p.labPath
    ? `<a href="../../${p.labPath}" class="btn btn-secondary btn-sm">Open Interactive Trace Lab</a>`
    : "";

  const stackPills = p.stack.map((t) => `<span class="cs-pill">${esc(t)}</span>`).join("");

  const claimsHtml = (p.claims || [])
    .map((c) => {
      const badgeCls = c.status === "verified" ? "is-verified" : "is-todo";
      const badgeTxt = c.status === "verified" ? `VERIFIED · ${c.metric}` : `TODO · ${c.metric}`;
      const evLink = c.evidence
        ? ` <a href="../../${esc(c.evidence)}" style="color:#FF6B6B;text-decoration:underline;font-family:'Fira Code',monospace;font-size:0.74rem;">evidence JSON</a>`
        : "";
      return `<li class="claim-row"><span>${esc(c.statement)}${evLink}</span><span class="claim-badge ${badgeCls}">${esc(badgeTxt)}</span></li>`;
    })
    .join("");

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: p.title,
    description: p.tagline,
    codeRepository: p.repoUrl,
    programmingLanguage: p.stack.slice(0, 4),
    author: { "@type": "Person", name: profile.name, sameAs: profile.links.orcid },
    url: `${BASE_URL}/projects/${p.slug}/`
  });

  const outHtml = template
    .replaceAll("{{TITLE}}", esc(p.title))
    .replaceAll("{{TAGLINE}}", esc(p.tagline))
    .replaceAll("{{SLUG}}", esc(p.slug))
    .replaceAll("{{REPO_URL}}", esc(p.repoUrl))
    .replaceAll("{{ARCH_PATH}}", esc(p.architecturePath))
    .replace("{{MEDICAL_BANNER}}", medicalBanner)
    .replace("{{STACK_PILLS}}", stackPills)
    .replace("{{EXTRA_CTA}}", extraCta)
    .replace("{{JSON_LD}}", jsonLd)
    .replace("{{SEC_OVERVIEW}}", esc(p.sections.overview))
    .replace("{{SEC_PROBLEM}}", esc(p.sections.problem))
    .replace("{{SEC_CONSTRAINTS}}", esc(p.sections.constraints))
    .replace("{{SEC_ARCHITECTURE}}", esc(p.sections.architectureSummary))
    .replace("{{SEC_CONTRACTS}}", esc(p.sections.dataContracts))
    .replace("{{SEC_DECISIONS}}", esc(p.sections.keyDecisions))
    .replace("{{SEC_FAILURES}}", esc(p.sections.failureModes))
    .replace("{{SEC_TESTING}}", esc(p.sections.testing))
    .replace("{{SEC_SECURITY}}", esc(p.sections.security))
    .replace("{{SEC_PERFORMANCE}}", esc(p.sections.performance))
    .replace("{{SEC_RESULTS}}", esc(p.sections.results))
    .replace("{{SEC_LESSONS}}", esc(p.sections.lessons))
    .replace("{{CLAIMS_HTML}}", claimsHtml);

  const outDir = path.join(ROOT, "projects", p.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), outHtml, "utf8");
}

/* 2. Generate Research Publication Pages */
for (const pub of profile.publications) {
  const evData = JSON.parse(fs.readFileSync(path.join(ROOT, pub.evidenceRef), "utf8"));
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    author: (pub.coAuthors || [profile.name]).map((name) => ({ "@type": "Person", name })),
    isPartOf: { "@type": "PublicationEvent", name: pub.venue },
    url: `${BASE_URL}/research/${pub.slug}/`,
    description: pub.summary
  });

  let metricsTable = "";
  if (evData.simulation && Array.isArray(evData.simulation.controllers)) {
    metricsTable = `
      <table style="width:100%;border-collapse:collapse;margin-top:0.85rem;font-family:'Fira Code',monospace;font-size:0.84rem;">
        <thead>
          <tr style="border-bottom:1px solid #30363D;text-align:left;color:#FF6B6B;">
            <th style="padding:0.55rem;">Controller</th>
            <th style="padding:0.55rem;">Avg Queue (Vehicles)</th>
            <th style="padding:0.55rem;">Avg Waiting Time (s)</th>
          </tr>
        </thead>
        <tbody>
          ${evData.simulation.controllers
            .map(
              (c) => `<tr style="border-bottom:1px solid #21262D;color:#E2E8F0;"><td style="padding:0.55rem;">${esc(c.name)}</td><td style="padding:0.55rem;">${c.avgQueueVehicles}</td><td style="padding:0.55rem;">${c.avgWaitingSeconds}</td></tr>`
            )
            .join("")}
        </tbody>
      </table>`;
  } else if (evData.results) {
    metricsTable = `
      <ul style="margin:0.75rem 0 0;padding-left:1.2rem;color:#CBD5E1;">
        <li>Dataset: <strong>${esc(evData.dataset.name)}</strong> (${evData.dataset.images} images · ${esc(evData.dataset.split)})</li>
        <li>Best Model: <strong>${esc(evData.results.bestModel)}</strong></li>
        <li>Test Accuracy: <strong>${evData.results.testAccuracyPercent}%</strong> · Weighted F1-Score: <strong>${evData.results.weightedF1Percent}%</strong></li>
        <li>Explainability: <strong>${esc(evData.results.explainability)}</strong></li>
      </ul>`;
  }

  const pubHtml = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(pub.title)} | Research — Nani</title>
  <meta name="description" content="${esc(pub.summary)}" />
  <link rel="canonical" href="${BASE_URL}/research/${esc(pub.slug)}/" />
  <meta property="og:type" content="article" />
  <meta property="og:title" content="${esc(pub.title)}" />
  <meta property="og:description" content="${esc(pub.summary)}" />
  <meta property="og:image" content="${BASE_URL}/assets/banner.jpg" />
  <link rel="stylesheet" href="../../css/style.css" />
  <script type="application/ld+json">${jsonLd}</script>
  <style>
    body { background: #0B0B0E; color: #F8FAFC; }
    .res-shell { max-width: 900px; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    .res-card { padding: 1.75rem; border-radius: 16px; background: #141821; border: 1px solid rgba(255, 77, 77, 0.3); margin-top: 1.25rem; }
    .res-badge { display: inline-block; font-family: "Fira Code", monospace; font-size: 0.75rem; font-weight: 700; padding: 0.25rem 0.7rem; border-radius: 999px; background: rgba(220, 38, 38, 0.2); color: #FF6B6B; border: 1px solid rgba(255, 107, 107, 0.4); }
    .res-card h1 { margin: 0.75rem 0 0.5rem; font-size: clamp(1.45rem, 2.8vw, 2rem); line-height: 1.3; }
    .res-meta { color: #94A3B8; font-size: 0.9rem; margin: 0 0 1rem; }
    .res-card h2 { margin: 1.4rem 0 0.5rem; font-size: 0.95rem; font-family: "Fira Code", monospace; text-transform: uppercase; letter-spacing: 0.06em; color: #FF6B6B; }
    .res-card p { color: #CBD5E1; line-height: 1.7; }
    pre.bib { padding: 1rem; border-radius: 10px; background: #0B0B0E; border: 1px solid #262C36; overflow-x: auto; font-family: "Fira Code", monospace; font-size: 0.78rem; color: #E2E8F0; }
  </style>
</head>
<body>
  <main class="res-shell">
    <nav aria-label="Breadcrumb" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:0.75rem;">
      <a href="../../index.html#research" class="btn btn-outline btn-sm">&larr; Back to Research</a>
      <a href="../../CITATION.cff" class="btn btn-secondary btn-sm">Download CITATION.cff</a>
    </nav>

    <article class="res-card">
      <span class="res-badge">${esc(pub.status)} · ${esc(pub.date)}</span>
      <h1>${esc(pub.title)}</h1>
      <p class="res-meta"><strong>Venue:</strong> ${esc(pub.venue)}<br/><strong>Role:</strong> ${esc(pub.role || "Author")} · <strong>DOI Status:</strong> ${esc(pub.doiStatus || "Pending publication")}<br/><strong>Authors:</strong> ${esc((pub.coAuthors || [profile.name]).join(", "))}<br/><strong>ORCID:</strong> <a href="${esc(profile.links.orcid)}" target="_blank" rel="noopener noreferrer" style="color:#FF6B6B;text-decoration:underline;">0009-0001-6721-2855</a></p>

      <h2>Abstract &amp; Contribution</h2>
      <p>${esc(pub.summary)}</p>

      <h2>Verified Experimental Evidence</h2>
      <p>Source artifact: <a href="../../${esc(pub.evidenceRef)}" style="color:#FF6B6B;text-decoration:underline;font-family:'Fira Code',monospace;">${esc(pub.evidenceRef)}</a></p>
      ${metricsTable}

      <h2>BibTeX Citation</h2>
      <pre class="bib" tabindex="0" aria-label="BibTeX citation">@inproceedings{reddy2026_${esc(pub.slug.replace(/-/g, "_"))},
  title     = {${esc(pub.title)}},
  author    = {${esc((pub.coAuthors || [profile.name]).join(" and "))}},
  booktitle = {${esc(pub.venue)}},
  year      = {2026}
}</pre>
    </article>
  </main>
</body>
</html>
`;
  const rDir = path.join(ROOT, "research", pub.slug);
  fs.mkdirSync(rDir, { recursive: true });
  fs.writeFileSync(path.join(rDir, "index.html"), pubHtml, "utf8");
}

/* 3. Generate Printable ATS-Friendly 1-Page HTML Resume (resume/index.html) */
const skillRows = Object.entries(profile.skills)
  .map(([cat, list]) => `<p><strong>${esc(cat)}:</strong> ${esc(list.join(", "))}</p>`)
  .join("\n");

const expHtml = profile.experience
  .map(
    (e) => `
    <div class="ats-item">
      <div class="ats-row"><strong>${esc(e.role)} — ${esc(e.organization)}</strong><span>${esc(e.period)} | ${esc(e.location)}</span></div>
      <ul>${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
    </div>`
  )
  .join("\n");

const flagshipOrder = ["tracerecover", "urbanshield-ai", "agentheal", "superr-selector-s2"];
const orderedForResume = [
  ...flagshipOrder.map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean),
  ...projects.filter((p) => !flagshipOrder.includes(p.slug))
];

const projAtsHtml = orderedForResume
  .slice(0, 4)
  .map((p) => {
    const disc = p.medicalDisclaimer ? " (Research prototype only; not a certified medical device.)" : "";
    return `
    <div class="ats-item">
      <div class="ats-row"><strong>${esc(p.title)}</strong><span>${esc(p.stack.slice(0, 5).join(", "))}</span></div>
      <p>${esc(p.sections.results)}${esc(disc)}</p>
    </div>`;
  })
  .join("\n");

const pubAtsHtml = profile.publications
  .map((pub) => `<li><strong>${esc(pub.title)}</strong> — ${esc(pub.venue)} (${esc(pub.status)}). ${esc(pub.summary)}</li>`)
  .join("\n");

const eduAtsHtml = profile.education
  .map((ed) => `<div class="ats-row"><strong>${esc(ed.degree)}, ${esc(ed.institution)}</strong><span>${esc(ed.period)} | ${esc(ed.score)}</span></div>`)
  .join("\n");

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ATS Resume — ${esc(profile.name)}</title>
  <meta name="description" content="Printable ATS-friendly engineering resume for ${esc(profile.name)} (${esc(profile.headline)})." />
  <link rel="canonical" href="${BASE_URL}/resume/" />
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: "Inter", "Segoe UI", Arial, sans-serif; background: #0B0B0E; color: #111827; padding: 1.5rem 1rem 3rem; line-height: 1.42; }
    .toolbar { max-width: 820px; margin: 0 auto 1rem; display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; }
    .toolbar a, .toolbar button { padding: 0.5rem 0.95rem; border-radius: 8px; font-weight: 600; font-size: 0.85rem; cursor: pointer; text-decoration: none; }
    .btn-back { background: #161B22; color: #F8FAFC; border: 1px solid #30363D; }
    .btn-print { background: #DC2626; color: #FFFFFF; border: 1px solid #FF4D4D; }
    .sheet { max-width: 820px; margin: 0 auto; background: #FFFFFF; padding: 1.75rem 2rem; border-radius: 10px; box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5); }
    .sheet header { border-bottom: 2px solid #111827; padding-bottom: 0.65rem; margin-bottom: 0.85rem; }
    .sheet h1 { margin: 0; font-size: 1.45rem; letter-spacing: 0.02em; text-transform: uppercase; }
    .sheet .sub { margin: 0.2rem 0 0; font-size: 0.86rem; color: #374151; font-weight: 600; }
    .sheet .contact { margin: 0.35rem 0 0; font-size: 0.8rem; color: #1F2937; }
    .sheet .contact a { color: #991B1B; text-decoration: none; }
    section { margin-top: 0.85rem; }
    h2 { margin: 0 0 0.4rem; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.06em; color: #991B1B; border-bottom: 1px solid #D1D5DB; padding-bottom: 0.15rem; }
    p { margin: 0.25rem 0; font-size: 0.83rem; }
    ul { margin: 0.2rem 0 0.4rem; padding-left: 1.15rem; font-size: 0.82rem; }
    li { margin-bottom: 0.16rem; }
    .ats-item { margin-bottom: 0.5rem; }
    .ats-row { display: flex; justify-content: space-between; gap: 0.75rem; font-size: 0.84rem; flex-wrap: wrap; }
    .ats-row span { color: #4B5563; font-size: 0.79rem; }
    @media print {
      @page { size: A4; margin: 0.45in; }
      body { background: #FFFFFF; padding: 0; }
      .toolbar { display: none !important; }
      .sheet { box-shadow: none; padding: 0; border-radius: 0; max-width: 100%; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <a href="../index.html" class="btn-back">&larr; Back to Portfolio</a>
    <button type="button" class="btn-print" onclick="window.print()">Print / Export 1-Page PDF</button>
  </div>

  <main class="sheet">
    <header>
      <h1>${esc(profile.name)}</h1>
      <p class="sub">${esc(profile.headline)}</p>
      <p class="contact">
        ${esc(profile.location)} ·
        <a href="mailto:${esc(profile.links.email)}">${esc(profile.links.email)}</a> ·
        <a href="${esc(profile.links.github)}">github.com/NANIPRABHAS1302</a> ·
        <a href="${esc(profile.links.linkedin)}">LinkedIn</a> ·
        <a href="${esc(profile.links.orcid)}">ORCID: 0009-0001-6721-2855</a> ·
        <a href="${esc(profile.links.portfolio)}">naniprabhas1302.github.io</a>
      </p>
    </header>

    <section>
      <h2>Summary</h2>
      <p>${esc(profile.summary)}</p>
    </section>

    <section>
      <h2>Education</h2>
      ${eduAtsHtml}
    </section>

    <section>
      <h2>Technical Skills</h2>
      ${skillRows}
    </section>

    <section>
      <h2>Experience</h2>
      ${expHtml}
    </section>

    <section>
      <h2>Research &amp; Publications</h2>
      <ul>${pubAtsHtml}</ul>
    </section>

    <section>
      <h2>Selected Projects</h2>
      ${projAtsHtml}
    </section>

    <section>
      <h2>Honors &amp; Certifications</h2>
      <ul>
        ${profile.honors.slice(0, 3).map((h) => `<li>${esc(h)}</li>`).join("")}
        <li><strong>Certifications:</strong> ${esc(profile.certifications.slice(0, 5).join(" · "))}</li>
      </ul>
    </section>
  </main>
</body>
</html>
`;

fs.mkdirSync(path.join(ROOT, "resume"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "resume/index.html"), resumeHtml, "utf8");
const rootResumeHtml = resumeHtml
  .replace('href="../index.html"', 'href="index.html"')
  .replace(`${BASE_URL}/resume/`, `${BASE_URL}/resume.html`);
fs.writeFileSync(path.join(ROOT, "resume.html"), rootResumeHtml, "utf8");

/* 4. Update sitemap.xml */
const writingSlugs = [
  "self-healing-llm-agents",
  "spatial-risk-routing-h3-networkx",
  "decentralized-marl-traffic-signal-control"
];
const urls = [
  `${BASE_URL}/`,
  ...projects.map((p) => `${BASE_URL}/projects/${p.slug}/`),
  `${BASE_URL}/labs/tracerecover/`,
  `${BASE_URL}/skyline/`,
  ...profile.publications.map((pub) => `${BASE_URL}/research/${pub.slug}/`),
  ...writingSlugs.map((slug) => `${BASE_URL}/writing/${slug}/`),
  `${BASE_URL}/resume/`,
  `${BASE_URL}/resume.html`,
  `${BASE_URL}/privacy.html`
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u, i) => `  <url>
    <loc>${u}</loc>
    <lastmod>2026-11-29</lastmod>
    <priority>${i === 0 ? "1.0" : "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");

console.log(JSON.stringify({ buildPagesOk: true, caseStudies: projects.length, researchPages: profile.publications.length, sitemapUrls: urls.length }));
