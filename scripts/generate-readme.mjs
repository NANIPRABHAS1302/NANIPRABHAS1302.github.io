#!/usr/bin/env node
/**
 * Syncs verified Research & Featured Projects from data/profile.json and data/projects/*.json
 * into github-profile-ready/README.md (and PROFILE_README.md) strictly between
 * <!-- AUTO:START --> and <!-- AUTO:END --> markers, preserving the 2-column hero dashboard.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const profile = JSON.parse(fs.readFileSync(path.join(ROOT, "data/profile.json"), "utf8"));
const projectOrder = [
  "tracerecover.json",
  "superr-selector-s2.json",
  "medical-equipment-predictor.json",
  "urbanshield-ai.json",
  "glucotwin-ai.json",
  "waste-classification-cnn.json"
];

const projects = projectOrder.map((f) =>
  JSON.parse(fs.readFileSync(path.join(ROOT, "data/projects", f), "utf8"))
);

const pubLines = profile.publications
  .map((pub) => {
    const pageUrl = `${profile.links.portfolio}research/${pub.slug}/`;
    return `- **${pub.venue}** *(${pub.status} · ${pub.date})*  \n  **"${pub.title}"** — [Research Page](${pageUrl})  \n  ${pub.summary}`;
  })
  .join("\n\n");

const projRows = projects
  .map((p) => {
    const caseStudy = `${profile.links.portfolio}projects/${p.slug}/`;
    const verifiedMetrics = (p.claims || [])
      .filter((c) => c.status === "verified")
      .map((c) => `**${c.metric}**`)
      .join(" · ");
    const disclaimer = p.medicalDisclaimer ? " *(Research prototype only — not a certified medical device)*" : "";
    return `| **${p.title}** | ${p.stack.slice(0, 5).join(", ")} | ${p.tagline}${verifiedMetrics ? ` (${verifiedMetrics})` : ""}${disclaimer} | [Repo](${p.repoUrl}) · [Case Study](${caseStudy}) |`;
  })
  .join("\n");

const autoBlock = `<!-- AUTO:START -->
### Research & Publications

${pubLines}

---

### Featured Projects

| Project | Stack | Verified Summary | Links |
| :--- | :--- | :--- | :--- |
${projRows}
<!-- AUTO:END -->`;

const targets = [
  path.join(ROOT, "github-profile-ready/README.md"),
  path.join(ROOT, "PROFILE_README.md")
];

for (const target of targets) {
  if (!fs.existsSync(target)) continue;
  let md = fs.readFileSync(target, "utf8");
  if (md.includes("<!-- AUTO:START -->") && md.includes("<!-- AUTO:END -->")) {
    md = md.replace(/<!-- AUTO:START -->[\s\S]*?<!-- AUTO:END -->/, autoBlock);
  } else {
    const startIdx = md.indexOf("### Research & Publications");
    const endIdx = md.indexOf("<details>");
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      md = `${md.slice(0, startIdx)}${autoBlock}\n\n${md.slice(endIdx)}`;
    }
  }
  fs.writeFileSync(target, md, "utf8");
}

console.log(JSON.stringify({ generateReadmeOk: true, syncedProjects: projects.length, syncedPublications: profile.publications.length }));
