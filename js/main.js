/**
 * Portfolio Application Script (Zero Dependencies · Vanilla ES Module)
 * Hydrates UI from window.PORTFOLIO_DATA and coordinates modular widgets.
 */
import { initWeatherWidget } from "./weather.js";
import { initGitHubSidebar } from "./sidebar.js";
import { renderArchitectureDiagram, destroyArchitectureDiagram } from "./architecture.js";

const DATA = window.PORTFOLIO_DATA;

const REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ICONS = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    terminal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    cpu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>',
    brain: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
    network: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M10.5 6.5 6.5 17.5M13.5 6.5l4 11M7 19h10"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    "bar-chart": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3v18h18"/><rect x="7" y="10" width="3" height="7"/><rect x="12" y="6" width="3" height="11"/><rect x="17" y="13" width="3" height="4"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  /* Safe Storage Helpers */
  function readStorage(store, key) {
    try {
      return store.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function writeStorage(store, key, val) {
    try {
      store.setItem(key, val);
    } catch (_) {
      /* ignore restricted storage */
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Toast Helper */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    toast.setAttribute("aria-hidden", "false");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
      toast.setAttribute("aria-hidden", "true");
    }, 2600);
  }

  /* --------------------------------------------------------------------------
     1. Hydrate Sections from window.PORTFOLIO_DATA
     -------------------------------------------------------------------------- */
  function hydrateProfile() {
    const p = DATA.profile;
    document.getElementById("hero-name").textContent = p.name;
    document.getElementById("hero-headline").textContent = p.headline;
    document.getElementById("hero-university").textContent = p.university;
    document.getElementById("hero-degree").textContent = p.degreeShort;
    document.getElementById("hero-availability").textContent = p.availability;
    document.getElementById("profile-monogram").textContent = p.initials;

    const resumeBtn = document.getElementById("resume-download-btn");
    if (resumeBtn && !resumeBtn.getAttribute("href")) resumeBtn.setAttribute("href", "resume/index.html");

    const pills = [
      { label: "GitHub", href: p.links.github, icon: ICONS.github, external: true },
      { label: "LinkedIn", href: p.links.linkedin, icon: ICONS.linkedin, external: true },
      ...(p.links.orcid ? [{ label: "ORCID", href: p.links.orcid, icon: ICONS.book, external: true }] : []),
      { label: "Email", href: `mailto:${p.links.email}`, icon: ICONS.mail, external: false }
    ];

    const quickContainer = document.getElementById("hero-social-pills");
    if (quickContainer) {
      quickContainer.innerHTML = pills
        .map(
          (item) =>
            `<a class="social-pill" href="${escapeHtml(item.href)}" ${
              item.external ? 'target="_blank" rel="noopener noreferrer"' : ""
            }>${item.icon}<span>${escapeHtml(item.label)}</span></a>`
        )
        .join("");
    }

    const footerSocials = document.getElementById("footer-socials");
    if (footerSocials) {
      footerSocials.innerHTML = pills
        .map(
          (item) =>
            `<a class="social-pill" href="${escapeHtml(item.href)}" aria-label="${escapeHtml(item.label)}" ${
              item.external ? 'target="_blank" rel="noopener noreferrer"' : ""
            }>${item.icon}<span>${escapeHtml(item.label)}</span></a>`
        )
        .join("");
    }
  }

  function setupAvatarFallback() {
    const img = document.getElementById("profile-photo");
    const monogram = document.getElementById("profile-monogram");
    if (!img || !monogram) return;

    const showMonogram = () => {
      img.classList.add("is-hidden");
      monogram.classList.add("is-visible");
    };

    const showPhoto = () => {
      img.classList.remove("is-hidden");
      monogram.classList.remove("is-visible");
    };

    img.addEventListener("error", showMonogram);
    img.addEventListener("load", () => {
      if (img.naturalWidth === 0) showMonogram();
      else showPhoto();
    });

    if (img.complete) {
      if (img.naturalWidth === 0) showMonogram();
      else showPhoto();
    }
  }

  function hydrateAbout() {
    const paragraphsEl = document.getElementById("about-paragraphs");
    const highlightsEl = document.getElementById("about-highlights");
    const statsEl = document.getElementById("stats-grid");

    if (paragraphsEl) {
      paragraphsEl.innerHTML = DATA.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    if (highlightsEl) {
      highlightsEl.innerHTML = DATA.about.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    }

    if (statsEl) {
      statsEl.innerHTML = DATA.about.stats
        .map(
          (stat) => `
          <div class="card stat-card">
            <div class="stat-icon">${ICONS[stat.icon] || ICONS.code}</div>
            <div>
              <div class="stat-value" data-count-target="${stat.value}" data-count-suffix="${escapeHtml(stat.suffix)}">0${escapeHtml(stat.suffix)}</div>
              <div class="stat-label">${escapeHtml(stat.label)}</div>
            </div>
          </div>`
        )
        .join("");
    }
  }

  function hydrateSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;

    grid.innerHTML = DATA.skills
      .map(
        (group) => `
        <article class="card skill-category-card">
          <div class="skill-cat-header">
            <div class="skill-cat-icon">${ICONS[group.icon] || ICONS.code}</div>
            <h3>${escapeHtml(group.category)}</h3>
          </div>
          <div class="skill-bars">
            ${group.items
              .map(
                (item) => `
                <div class="skill-item">
                  <div class="skill-item-top">
                    <span>${escapeHtml(item.name)}</span>
                    <span class="skill-pct">${item.level}%</span>
                  </div>
                  <div class="skill-track" role="progressbar" aria-label="${escapeHtml(item.name)} proficiency" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${item.level}">
                    <div class="skill-fill" data-skill-level="${item.level}"></div>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function hydrateDomains() {
    const grid = document.getElementById("domains-grid");
    if (!grid) return;

    grid.innerHTML = DATA.domains
      .map(
        (domain) => `
        <article class="card domain-card">
          <div class="domain-icon">${ICONS[domain.icon] || ICONS.brain}</div>
          <h3>${escapeHtml(domain.title)}</h3>
          <p>${escapeHtml(domain.description)}</p>
          <div class="tag-row">
            ${domain.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderProjects(filter = "All") {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      filter === "All"
        ? DATA.projects
        : DATA.projects.filter((proj) => proj.categories.includes(filter));

    grid.innerHTML = list
      .map(
        (proj) => `
        <article class="card project-card" data-project-id="${escapeHtml(proj.id)}" data-top-pick="${proj.featuredTop3 ? "true" : "false"}">
          <div class="project-cover cover-${escapeHtml(proj.accent || "blue")}">
            <span class="project-cover-badge">${escapeHtml(proj.badge)}</span>
            <div class="project-cover-cats">
              ${proj.categories.slice(0, 2).map((c) => `<span class="project-cover-cat">${escapeHtml(c)}</span>`).join("")}
            </div>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-tagline">${escapeHtml(proj.tagline)}</p>
            <div class="tag-row">
              ${proj.tags.slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <div class="project-links">
                <a class="btn btn-outline btn-sm" href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" data-stop-modal>
                  ${ICONS.github}
                  <span>GitHub</span>
                </a>
                ${
                  proj.caseStudyUrl
                    ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(proj.caseStudyUrl)}" data-stop-modal>Case Study</a>`
                    : ""
                }
              </div>
              <button type="button" class="btn btn-secondary btn-sm" data-open-modal="${escapeHtml(proj.id)}">
                Details
              </button>
            </div>
          </div>
        </article>`
      )
      .join("");

    attachProjectCardInteractions();
  }

  function hydrateTimeline() {
    const expEl = document.getElementById("experience-timeline");
    const eduEl = document.getElementById("education-timeline");

    if (expEl) {
      expEl.innerHTML = DATA.experience
        .map(
          (item) => `
          <div class="timeline-item">
            <h4 class="timeline-title">${escapeHtml(item.role)}</h4>
            <p class="timeline-org">${escapeHtml(item.organization)}</p>
            <p class="timeline-meta">${escapeHtml(item.period)} · ${escapeHtml(item.location)}</p>
            <ul class="timeline-bullets">
              ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>`
        )
        .join("");
    }

    if (eduEl) {
      eduEl.innerHTML = DATA.education
        .map(
          (item) => `
          <div class="timeline-item">
            <h4 class="timeline-title">${escapeHtml(item.degree)}</h4>
            <p class="timeline-org">${escapeHtml(item.institution)}</p>
            <p class="timeline-meta">${escapeHtml(item.period)} · ${escapeHtml(item.score)}</p>
            <ul class="timeline-bullets">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </div>`
        )
        .join("");
    }
  }

  function hydrateResearch() {
    const grid = document.getElementById("research-grid");
    if (!grid) return;

    grid.innerHTML = DATA.research
      .map(
        (paper) => `
        <article class="card research-card ${paper.featured ? "is-featured" : ""}">
          <div class="research-badge-row">
            <span class="research-pill ${paper.featured ? "" : "is-secondary"}">${escapeHtml(paper.badge)}</span>
            <span class="research-period">${escapeHtml(paper.period)}</span>
          </div>
          <h3 class="research-title">${escapeHtml(paper.title)}</h3>
          <p class="research-venue">${escapeHtml(paper.venue)}${paper.role ? ` · <strong>Role:</strong> ${escapeHtml(paper.role)}` : ""}${paper.doiStatus ? ` · <em>${escapeHtml(paper.doiStatus)}</em>` : ""}</p>
          <p class="research-summary">${escapeHtml(paper.summary)}</p>
          <ul class="research-points">
            ${paper.contributions.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${paper.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div style="margin-top:0.65rem;display:flex;flex-wrap:wrap;gap:0.5rem;">
            ${
              paper.paperPageUrl
                ? `<a href="${escapeHtml(paper.paperPageUrl)}" class="btn btn-secondary btn-sm">Read Full Publication Page &rarr;</a>`
                : ""
            }
            ${
              paper.orcidUrl
                ? `<a href="${escapeHtml(paper.orcidUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">ORCID Profile ↗</a>`
                : ""
            }
          </div>
        </article>`
      )
      .join("");
  }

  function renderCertifications(filter = "All") {
    const grid = document.getElementById("certifications-grid");
    if (!grid) return;

    const list =
      filter === "All"
        ? DATA.certifications
        : DATA.certifications.filter((cert) => cert.group === filter);

    grid.innerHTML = list
      .map(
        (cert) => `
        <article class="card cert-card">
          <div class="cert-top">
            <div class="cert-icon">${ICONS[cert.icon] || ICONS.award}</div>
            <span class="cert-cat">${escapeHtml(cert.category)}</span>
          </div>
          <h3>${escapeHtml(cert.title)}</h3>
          <span class="cert-issuer">${escapeHtml(cert.issuer)}</span>
          <p class="cert-detail">${escapeHtml(cert.detail)}</p>
        </article>`
      )
      .join("");
  }

  function setupCertFilters() {
    const filterContainer = document.getElementById("cert-filters");
    if (!filterContainer) return;

    const tabs = Array.from(filterContainer.querySelectorAll("[data-cert-filter]"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderCertifications(tab.getAttribute("data-cert-filter") || "All");
      });
    });
  }

  function hydrateContact() {
    const channelsEl = document.getElementById("contact-channels");
    if (!channelsEl) return;
    const links = DATA.profile.links;

    channelsEl.innerHTML = `
      <div class="channel-row">
        <a class="channel-link" href="mailto:${escapeHtml(links.email)}">
          ${ICONS.mail}
          <div class="channel-meta">
            <small>Email</small>
            <span>${escapeHtml(links.email)}</span>
          </div>
        </a>
        <button type="button" class="copy-btn" id="copy-email-btn">Copy</button>
      </div>
      <div class="channel-row">
        <a class="channel-link" href="${escapeHtml(links.linkedin)}" target="_blank" rel="noopener noreferrer">
          ${ICONS.linkedin}
          <div class="channel-meta">
            <small>LinkedIn</small>
            <span>lakshmi-narasimha-reddy-104972282</span>
          </div>
        </a>
      </div>
      <div class="channel-row">
        <a class="channel-link" href="${escapeHtml(links.github)}" target="_blank" rel="noopener noreferrer">
          ${ICONS.github}
          <div class="channel-meta">
            <small>GitHub</small>
            <span>github.com/NANIPRABHAS1302</span>
          </div>
        </a>
      </div>
      ${
        links.orcid
          ? `<div class="channel-row">
        <a class="channel-link" href="${escapeHtml(links.orcid)}" target="_blank" rel="noopener noreferrer">
          ${ICONS.book}
          <div class="channel-meta">
            <small>ORCID</small>
            <span>0009-0001-6721-2855</span>
          </div>
        </a>
      </div>`
          : ""
      }
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(links.email);
          copyBtn.textContent = "Copied!";
          showToast("Email copied to clipboard");
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1800);
        } catch (_) {
          showToast(links.email);
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Theme Toggle (Persisted in localStorage)
     -------------------------------------------------------------------------- */
  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    const applyState = (theme) => {
      document.documentElement.setAttribute("data-theme", theme);
      const isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    };

    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyState(current);

    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyState(next);
      writeStorage(localStorage, "portfolio_theme", next);
    });
  }

  /* --------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     -------------------------------------------------------------------------- */
  function setupMobileDrawer() {
    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mobile-close-btn");
    const backdrop = document.getElementById("drawer-backdrop");
    if (!drawer || !openBtn) return;

    const setOpen = (isOpen) => {
      drawer.classList.toggle("is-open", isOpen);
      drawer.setAttribute("aria-hidden", String(!isOpen));
      openBtn.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
      if (isOpen && closeBtn) closeBtn.focus();
      else if (!isOpen) openBtn.focus();
    };

    openBtn.addEventListener("click", () => setOpen(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    if (backdrop) backdrop.addEventListener("click", () => setOpen(false));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        openBtn.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Typing Role Rotation
     -------------------------------------------------------------------------- */
  function setupTypingAnimation() {
    const target = document.getElementById("typing-role");
    const roles = DATA.profile.typingRoles;
    if (!target || !roles || !roles.length) return;

    const reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    if (REDUCED_MOTION || (reduceMq && reduceMq.matches)) {
      target.textContent = roles[0];
      return;
    }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;
    let timerId = null;

    const tick = () => {
      if ((reduceMq && reduceMq.matches) || document.body.classList.contains("recruiter-mode")) {
        target.textContent = roles[0];
        return;
      }
      const currentRole = roles[roleIdx];
      if (deleting) {
        charIdx = Math.max(0, charIdx - 1);
        target.textContent = currentRole.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          timerId = setTimeout(tick, 320);
          return;
        }
        timerId = setTimeout(tick, 34);
      } else {
        const nextRole = roles[roleIdx];
        charIdx = Math.min(nextRole.length, charIdx + 1);
        target.textContent = nextRole.slice(0, charIdx);
        if (charIdx === nextRole.length) {
          deleting = true;
          timerId = setTimeout(tick, 1800);
          return;
        }
        timerId = setTimeout(tick, 58);
      }
    };

    timerId = setTimeout(tick, 1800);
    if (reduceMq && typeof reduceMq.addEventListener === "function") {
      reduceMq.addEventListener("change", (ev) => {
        if (ev.matches) {
          clearTimeout(timerId);
          target.textContent = roles[0];
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     5. Hero Canvas Particle Constellation
     -------------------------------------------------------------------------- */
  function setupHeroParticles() {
    const canvas = document.getElementById("hero-particles");
    if (!canvas || REDUCED_MOTION) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 18 : 34;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.6 + 1
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - dist / 110) * 0.24})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    };

    const reduceMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    let offScreen = false;
    const syncPlayback = () => {
      const reduced = Boolean(reduceMq && reduceMq.matches) || document.body.classList.contains("recruiter-mode");
      const shouldPause = document.hidden || offScreen || reduced;
      if (shouldPause && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        if (reduced) ctx.clearRect(0, 0, width, height);
      } else if (!shouldPause && !rafId) {
        draw();
      }
    };

    resize();
    syncPlayback();

    if (reduceMq && typeof reduceMq.addEventListener === "function") {
      reduceMq.addEventListener("change", syncPlayback);
    }

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          offScreen = !entries[0].isIntersecting;
          syncPlayback();
        },
        { threshold: 0.02 }
      );
      obs.observe(canvas);
    }

    document.addEventListener("visibilitychange", syncPlayback);
  }

  /* --------------------------------------------------------------------------
     6. Scroll Progress, Active Nav, Back-to-Top & Scroll Reveal Observers
     -------------------------------------------------------------------------- */
  function setupScrollEffects() {
    const progressEl = document.getElementById("scroll-progress");
    const backToTopBtn = document.getElementById("back-to-top");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const updateScrollUI = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressEl) progressEl.style.width = `${pct}%`;
      if (backToTopBtn) backToTopBtn.classList.toggle("is-visible", scrollTop > 420);
    };

    window.addEventListener("scroll", updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? "auto" : "smooth" });
      });
    }

    if ("IntersectionObserver" in window) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => navObserver.observe(sec));

      const revealEls = document.querySelectorAll(".reveal");
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      /* Stats Count-Up */
      const statsEl = document.getElementById("stats-grid");
      if (statsEl) {
        const statObserver = new IntersectionObserver(
          (entries, obs) => {
            if (entries.some((e) => e.isIntersecting)) {
              animateStats();
              obs.unobserve(statsEl);
            }
          },
          { threshold: 0.2 }
        );
        statObserver.observe(statsEl);
      }

      /* Skill Bar Animation */
      const skillsEl = document.getElementById("skills-grid");
      if (skillsEl) {
        const skillObserver = new IntersectionObserver(
          (entries, obs) => {
            if (entries.some((e) => e.isIntersecting)) {
              fillSkillBars();
              obs.unobserve(skillsEl);
            }
          },
          { threshold: 0.15 }
        );
        skillObserver.observe(skillsEl);
      }
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      animateStats();
      fillSkillBars();
    }
  }

  function animateValue(el, from, to, duration, suffix = "") {
    if (REDUCED_MOTION || duration <= 0) {
      el.textContent = `${to.toLocaleString()}${suffix}`;
      return;
    }
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(from + (to - from) * eased);
      el.textContent = `${current.toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function animateStats() {
    document.querySelectorAll("[data-count-target]").forEach((el) => {
      const target = Number(el.getAttribute("data-count-target")) || 0;
      const suffix = el.getAttribute("data-count-suffix") || "";
      animateValue(el, 0, target, 850, suffix);
    });
  }

  function fillSkillBars() {
    document.querySelectorAll("[data-skill-level]").forEach((bar) => {
      const lvl = Number(bar.getAttribute("data-skill-level")) || 0;
      bar.style.width = `${lvl}%`;
    });
  }

  /* --------------------------------------------------------------------------
     7. Project Filters, 3D Hover Tilt & Accessible Detail Modal
     -------------------------------------------------------------------------- */
  let lastFocusedEl = null;

  function setupProjectFilters() {
    const filterContainer = document.getElementById("project-filters");
    if (!filterContainer) return;

    const tabs = Array.from(filterContainer.querySelectorAll(".filter-tab"));
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderProjects(tab.getAttribute("data-filter") || "All");
      });
    });
  }

  function attachProjectCardInteractions() {
    const cards = document.querySelectorAll(".project-card");
    cards.forEach((card) => {
      const projectId = card.getAttribute("data-project-id");

      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-modal]")) return;
        openProjectModal(projectId, card);
      });

      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (e.target.closest("a, button")) return;
          e.preventDefault();
          openProjectModal(projectId, card);
        }
      });

      const detailBtn = card.querySelector("[data-open-modal]");
      if (detailBtn) {
        detailBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          openProjectModal(projectId, detailBtn);
        });
      }

      if (FINE_POINTER && !REDUCED_MOTION) {
        card.addEventListener("mousemove", (e) => {
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          const rotateX = (-y * 6).toFixed(2);
          const rotateY = (x * 6).toFixed(2);
          card.style.transform = `translateY(-4px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      }
    });
  }

  function openProjectModal(projectId, triggerEl) {
    const modal = document.getElementById("project-modal");
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!modal || !project) return;

    lastFocusedEl = triggerEl || document.activeElement;

    const medBanner = document.getElementById("modal-medical-disclaimer");
    if (medBanner) medBanner.hidden = !project.medicalDisclaimer;

    document.getElementById("modal-badge").textContent = project.badge;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-tagline").textContent = project.tagline;
    document.getElementById("modal-problem").textContent = project.problem;
    document.getElementById("modal-approach").textContent = project.approach;
    document.getElementById("modal-architecture").textContent = project.architecture;

    const diagramSlot = document.getElementById("modal-architecture-diagram");
    if (diagramSlot) {
      if (project.architecturePath) {
        renderArchitectureDiagram(diagramSlot, project.architecturePath);
      } else {
        destroyArchitectureDiagram();
        diagramSlot.innerHTML = "";
      }
    }

    document.getElementById("modal-tools").innerHTML = project.tools
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join("");

    document.getElementById("modal-results").innerHTML = project.results
      .map((r) => `<li>${escapeHtml(r)}</li>`)
      .join("");

    const actionsEl = document.getElementById("modal-actions");
    actionsEl.innerHTML = `
      <a class="btn btn-primary btn-sm" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer">
        ${ICONS.github}
        <span>View Source on GitHub</span>
      </a>
      ${
        project.caseStudyUrl
          ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(project.caseStudyUrl)}">Full 12-Section Case Study</a>`
          : ""
      }
      <button type="button" class="btn btn-outline btn-sm" data-modal-close>Close</button>
    `;

    actionsEl.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeProjectModal);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || !modal.classList.contains("is-open")) return;
    destroyArchitectureDiagram();
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function setupProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal) return;

    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", closeProjectModal);
    });

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        closeProjectModal();
        return;
      }
      if (e.key === "Tab") {
        const focusables = modal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. Contact Form Validation & Formspree Integration
     -------------------------------------------------------------------------- */
  function setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    const fields = {
      name: document.getElementById("contact-name"),
      email: document.getElementById("contact-email"),
      subject: document.getElementById("contact-subject"),
      message: document.getElementById("contact-message")
    };
    const errors = {
      name: document.getElementById("error-name"),
      email: document.getElementById("error-email"),
      subject: document.getElementById("error-subject"),
      message: document.getElementById("error-message")
    };
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");

    const setFieldError = (key, msg) => {
      if (errors[key]) errors[key].textContent = msg;
      if (fields[key]) fields[key].classList.toggle("is-invalid", Boolean(msg));
    };

    Object.keys(fields).forEach((key) => {
      fields[key].addEventListener("input", () => setFieldError(key, ""));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.className = "form-status";
      }

      const nameVal = fields.name.value.trim();
      const emailVal = fields.email.value.trim();
      const subjectVal = fields.subject.value.trim();
      const messageVal = fields.message.value.trim();

      let valid = true;
      if (nameVal.length < 2) {
        setFieldError("name", "Please enter your name (at least 2 characters).");
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError("email", "Please enter a valid email address.");
        valid = false;
      }
      if (subjectVal.length < 3) {
        setFieldError("subject", "Please enter a brief subject.");
        valid = false;
      }
      if (messageVal.length < 10) {
        setFieldError("message", "Please enter a message (at least 10 characters).");
        valid = false;
      }

      if (!valid) return;

      const endpoint = DATA.profile.formspreeEndpoint || "";
      if (!endpoint || endpoint.includes("YOUR_FORMSPREE_ID")) {
        const mailtoHref = `mailto:${encodeURIComponent(DATA.profile.links.email)}?subject=${encodeURIComponent(
          `[Portfolio] ${subjectVal}`
        )}&body=${encodeURIComponent(`From: ${nameVal} (${emailVal})\n\n${messageVal}`)}`;

        if (statusEl) {
          statusEl.className = "form-status is-info";
          statusEl.innerHTML = `Form validation passed! Configure Formspree ID in <code>js/data.js</code> or <a href="${mailtoHref}" style="text-decoration:underline;font-weight:700;">open your email client now</a>.`;
        }
        showToast("Ready to send via email client");
        return;
      }

      submitBtn.disabled = true;
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: nameVal,
            email: emailVal,
            subject: subjectVal,
            message: messageVal
          })
        });

        if (res.ok) {
          form.reset();
          if (statusEl) {
            statusEl.className = "form-status is-success";
            statusEl.textContent = "Thank you! Your message has been sent successfully.";
          }
          showToast("Message sent successfully!");
        } else {
          throw new Error("Submission failed");
        }
      } catch (_) {
        if (statusEl) {
          statusEl.className = "form-status is-error";
          statusEl.textContent = `Could not send automatically. Please email ${DATA.profile.links.email} directly.`;
        }
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  /* --------------------------------------------------------------------------
     9. Live Visitor Counter (CounterAPI + sessionStorage + localStorage fallback)
     -------------------------------------------------------------------------- */
  async function setupVisitorCounter() {
    const heroCountEl = document.getElementById("hero-visitor-count");
    const footerCountEl = document.getElementById("footer-visitor-count");
    const sessionKey = "nani_portfolio_visit_counted";
    const cacheKey = "nani_portfolio_visits_cache";

    const alreadyCounted = readStorage(sessionStorage, sessionKey) === "1";
    const endpoint = alreadyCounted ? DATA.profile.counterApi.getUrl : DATA.profile.counterApi.upUrl;

    const displayCount = (count) => {
      const safeCount = Math.max(1, Number(count) || 1);
      if (heroCountEl) animateValue(heroCountEl, 0, safeCount, 750);
      if (footerCountEl) animateValue(footerCountEl, 0, safeCount, 750);
    };

    const useFallback = () => {
      const cached = parseInt(readStorage(localStorage, cacheKey) || "0", 10);
      let nextLocal = Number.isFinite(cached) && cached > 0 ? cached : 1;
      if (!alreadyCounted) {
        nextLocal = cached > 0 ? cached + 1 : 1;
        writeStorage(sessionStorage, sessionKey, "1");
      }
      writeStorage(localStorage, cacheKey, String(nextLocal));
      displayCount(nextLocal);
    };

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 4000) : null;

    try {
      const response = await fetch(endpoint, {
        method: "GET",
        cache: "no-store",
        signal: controller ? controller.signal : undefined
      });
      if (timeoutId) clearTimeout(timeoutId);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const payload = await response.json();
      const count = typeof payload.count === "number" ? payload.count : Number(payload.value);
      if (!Number.isFinite(count)) throw new Error("Invalid counter response");

      writeStorage(sessionStorage, sessionKey, "1");
      writeStorage(localStorage, cacheKey, String(count));
      displayCount(count);
    } catch (_) {
      if (timeoutId) clearTimeout(timeoutId);
      useFallback();
    }
  }

  /* --------------------------------------------------------------------------
     9.5 Live GitHub Engineering Metrics (Account Totals, 3D SVG & Telemetry)
     -------------------------------------------------------------------------- */
  function updateSyncedTimestamp(isLive) {
    const syncedEl = document.getElementById("gh-last-synced");
    if (!syncedEl) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    syncedEl.textContent = isLive ? `Last synced: ${timeStr}` : `Cached snapshot · ${timeStr}`;
  }

  function refreshMetricsSvg() {
    const svgImg = document.getElementById("gh-metrics-svg");
    const svgCard = document.getElementById("gh-metrics-svg-card");
    if (!svgImg) return;
    const username = (DATA.profile.githubMetrics && DATA.profile.githubMetrics.username) || "NANIPRABHAS1302";
    svgImg.style.display = "";
    if (svgCard) svgCard.style.display = "";
    svgImg.src = `https://raw.githubusercontent.com/${encodeURIComponent(username)}/${encodeURIComponent(username)}/main/github-metrics.svg?t=${Date.now()}`;
  }

  async function setupGitHubMetrics() {
    const cfg = DATA.profile.githubMetrics;
    if (!cfg) return false;

    const LANG_COLORS = {
      Python: "#3572A5",
      JavaScript: "#f1e05a",
      TypeScript: "#3178c6",
      HTML: "#e34c26",
      CSS: "#563d7c",
      "Jupyter Notebook": "#DA5B0B",
      Java: "#b07219",
      "C++": "#f34b7d",
      C: "#555555",
      Shell: "#89e051"
    };

    const topicsEl = document.getElementById("gh-mastered-topics");
    if (topicsEl && Array.isArray(cfg.masteredTopics)) {
      topicsEl.innerHTML = cfg.masteredTopics
        .map((topic) => `<span class="topic-chip">${escapeHtml(topic)}</span>`)
        .join("");
    }

    /* Hide third-party SVG metric cards cleanly if network/service is unavailable */
    document.querySelectorAll("[data-hide-on-error]").forEach((img) => {
      if (img.dataset.errBound === "1") return;
      img.dataset.errBound = "1";
      img.addEventListener("error", () => {
        img.style.display = "none";
        const panel = img.closest(".metrics-panel, .metrics-svg-card");
        if (panel) panel.style.display = "none";
      });
    });

    refreshMetricsSvg();

    const renderLanguages = (langs) => {
      const barEl = document.getElementById("gh-lang-bar");
      const legendEl = document.getElementById("gh-lang-legend");
      if (!barEl || !legendEl || !langs.length) return;

      barEl.innerHTML = langs
        .map(
          (l) =>
            `<span class="lang-segment" style="width:${l.pct}%;background:${l.color};" title="${escapeHtml(l.name)} ${l.pct}%"></span>`
        )
        .join("");

      legendEl.innerHTML = langs
        .map(
          (l) => `
          <div class="lang-item">
            <span class="lang-item-left">
              <span class="lang-dot" style="background:${l.color};"></span>
              <span>${escapeHtml(l.name)}</span>
            </span>
            <span class="lang-pct">${l.pct}%</span>
          </div>`
        )
        .join("");
    };

    const renderRecentRepos = (repos) => {
      const listEl = document.getElementById("gh-recent-repos");
      if (!listEl || !repos.length) return;
      listEl.innerHTML = repos
        .slice(0, 4)
        .map((repo) => {
          const color = LANG_COLORS[repo.language] || "#8b949e";
          return `
            <a class="recent-repo-row" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">
              <span class="recent-repo-name">${escapeHtml(repo.name)}</span>
              <span class="recent-repo-meta">
                ${repo.language ? `<span class="lang-dot" style="background:${color};"></span><span>${escapeHtml(repo.language)}</span>` : ""}
                ${typeof repo.stars === "number" && repo.stars > 0 ? `<span>★ ${repo.stars}</span>` : ""}
              </span>
            </a>`;
        })
        .join("");
    };

    const setTotals = ({ repos, followers, following, stars, forks }) => {
      const map = [
        ["live-repos", repos],
        ["live-followers", followers],
        ["live-following", following],
        ["live-stars", stars],
        ["live-forks", forks]
      ];
      map.forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(val);
      });
    };

    const applyFallback = () => {
      const syncEl = document.getElementById("gh-sync-status");
      if (syncEl) syncEl.textContent = "Cached Snapshot";
      const reposEl = document.getElementById("gh-repos");
      const followersEl = document.getElementById("gh-followers");
      const starsEl = document.getElementById("gh-stars");
      const joinedEl = document.getElementById("gh-joined");
      if (reposEl && reposEl.textContent === "--") reposEl.textContent = "6+";
      if (followersEl && followersEl.textContent === "--") followersEl.textContent = "Active";
      if (starsEl && starsEl.textContent === "--") starsEl.textContent = "—";
      if (joinedEl && joinedEl.textContent === "--") joinedEl.textContent = "GitHub";
      setTotals({ repos: "6+", followers: "—", following: "—", stars: "—", forks: "—" });
      renderLanguages(cfg.fallbackLanguages);
      renderRecentRepos(cfg.fallbackRepos);
      return false;
    };

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(cfg.username)}`, {
          cache: "no-store",
          signal: controller ? controller.signal : undefined
        }),
        fetch(`https://api.github.com/users/${encodeURIComponent(cfg.username)}/repos?per_page=100&sort=pushed`, {
          cache: "no-store",
          signal: controller ? controller.signal : undefined
        })
      ]);
      if (timeoutId) clearTimeout(timeoutId);
      if (!userRes.ok || !reposRes.ok) throw new Error("GitHub API unavailable");

      const user = await userRes.json();
      const repos = await reposRes.json();
      const allRepos = Array.isArray(repos) ? repos : [];
      const ownRepos = allRepos.filter((r) => !r.fork);
      const totalStars = allRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      const totalForks = allRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

      const syncEl = document.getElementById("gh-sync-status");
      if (syncEl) syncEl.textContent = "Live GitHub API";

      const nameEl = document.getElementById("gh-display-name");
      const bioEl = document.getElementById("gh-bio");
      const reposEl = document.getElementById("gh-repos");
      const followersEl = document.getElementById("gh-followers");
      const starsEl = document.getElementById("gh-stars");
      const joinedEl = document.getElementById("gh-joined");

      if (nameEl && user.name) nameEl.textContent = user.name;
      if (bioEl && user.bio) bioEl.textContent = user.bio;
      if (reposEl) reposEl.textContent = String(user.public_repos ?? ownRepos.length);
      if (followersEl) followersEl.textContent = String(user.followers ?? 0);
      if (starsEl) starsEl.textContent = String(totalStars);
      if (joinedEl && user.created_at) {
        const year = new Date(user.created_at).getFullYear();
        joinedEl.textContent = Number.isFinite(year) ? String(year) : "GitHub";
      }

      setTotals({
        repos: user.public_repos ?? ownRepos.length,
        followers: user.followers ?? 0,
        following: user.following ?? 0,
        stars: totalStars,
        forks: totalForks
      });

      const langCounts = {};
      ownRepos.forEach((r) => {
        if (!r.language) return;
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      });
      const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0);

      if (totalLangRepos > 0) {
        const computedLangs = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 6)
          .map(([name, count]) => ({
            name,
            pct: Math.max(1, Math.round((count / totalLangRepos) * 100)),
            color: LANG_COLORS[name] || "#8b949e"
          }));
        renderLanguages(computedLangs);
      } else {
        renderLanguages(cfg.fallbackLanguages);
      }

      if (ownRepos.length > 0) {
        renderRecentRepos(
          ownRepos.slice(0, 4).map((r) => ({
            name: r.name,
            language: r.language || "",
            stars: r.stargazers_count || 0,
            url: r.html_url
          }))
        );
      } else {
        renderRecentRepos(cfg.fallbackRepos);
      }
      return true;
    } catch (_) {
      if (timeoutId) clearTimeout(timeoutId);
      return applyFallback();
    }
  }

  /* --------------------------------------------------------------------------
     9.6 Interactive Daily Contributions Heatmap & 30-Day Commit Visualizer
     -------------------------------------------------------------------------- */
  async function setupContributionVisualizer() {
    const heatmapEl = document.getElementById("contrib-heatmap");
    const monthsEl = document.getElementById("contrib-months");
    const tooltipEl = document.getElementById("contrib-tooltip");
    const stageEl = document.getElementById("heatmap-stage");
    const readoutEl = document.getElementById("contrib-selected-readout");
    const barChartEl = document.getElementById("contrib-bar-chart");
    const barAxisEl = document.getElementById("contrib-bar-axis");
    const syncEl = document.getElementById("contrib-sync-status");
    const totalEl = document.getElementById("contrib-total");
    const bestDayEl = document.getElementById("contrib-best-day");
    const bestDayDateEl = document.getElementById("contrib-best-day-date");
    const currentStreakEl = document.getElementById("contrib-current-streak");
    const bestStreakEl = document.getElementById("contrib-best-streak");
    const barTotalEl = document.getElementById("contrib-30d-total");

    if (!heatmapEl || !barChartEl) return;

    const username = (DATA.profile.githubMetrics && DATA.profile.githubMetrics.username) || "NANIPRABHAS1302";
    const apiUrl = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;

    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const parseIsoDate = (iso) => {
      const parts = String(iso).split("-").map(Number);
      return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
    };

    const formatReadableDate = (iso) => {
      const dt = parseIsoDate(iso);
      return `${MONTHS[dt.getMonth()]} ${dt.getDate()}, ${dt.getFullYear()}`;
    };

    const formatCommitPhrase = (count, iso) => {
      const dateStr = formatReadableDate(iso);
      if (!count) return `No commits on ${dateStr}`;
      return `${count} ${count === 1 ? "commit" : "commits"} on ${dateStr}`;
    };

    const buildFallbackDataset = () => {
      const list = [];
      const end = new Date();
      end.setHours(0, 0, 0, 0);
      for (let i = 364; i >= 0; i--) {
        const d = new Date(end);
        d.setDate(end.getDate() - i);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, "0");
        const dd = String(d.getDate()).padStart(2, "0");
        const seed = (d.getDate() * 17 + (d.getMonth() + 1) * 31 + i * 7) % 29;
        let count = 0;
        if (i < 14 && seed % 3 !== 0) count = (seed % 6) + 1;
        else if (seed > 21) count = (seed - 19) * 2;
        else if (seed > 16) count = seed - 15;
        const level = count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 9 ? 3 : 4;
        list.push({ date: `${yyyy}-${mm}-${dd}`, count, level });
      }
      return list;
    };

    const computeMetrics = (days) => {
      let total = 0;
      let maxCount = 0;
      let maxDate = "";
      let bestStreak = 0;
      let running = 0;

      days.forEach((d) => {
        const c = Number(d.count) || 0;
        total += c;
        if (c > maxCount) {
          maxCount = c;
          maxDate = d.date;
        }
        if (c > 0) {
          running += 1;
          if (running > bestStreak) bestStreak = running;
        } else {
          running = 0;
        }
      });

      /* Current streak: allow today to be 0 if yesterday had commits */
      let currentStreak = 0;
      let idx = days.length - 1;
      if (idx >= 0 && (Number(days[idx].count) || 0) === 0) {
        idx -= 1;
      }
      while (idx >= 0 && (Number(days[idx].count) || 0) > 0) {
        currentStreak += 1;
        idx -= 1;
      }

      return { total, maxCount, maxDate, currentStreak, bestStreak };
    };

    const showTooltip = (anchorEl, text) => {
      if (!tooltipEl || !stageEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const anchorRect = anchorEl.getBoundingClientRect();
      let left = anchorRect.left - stageRect.left + anchorRect.width / 2;
      const top = anchorRect.top - stageRect.top;

      tooltipEl.textContent = text;
      tooltipEl.classList.add("is-visible");
      tooltipEl.setAttribute("aria-hidden", "false");

      const halfWidth = tooltipEl.offsetWidth / 2;
      const minLeft = halfWidth + 8;
      const maxLeft = Math.max(minLeft, stageRect.width - halfWidth - 8);
      left = Math.min(maxLeft, Math.max(minLeft, left));

      tooltipEl.style.left = `${left}px`;
      tooltipEl.style.top = `${top}px`;
    };

    const hideTooltip = () => {
      if (!tooltipEl) return;
      tooltipEl.classList.remove("is-visible");
      tooltipEl.setAttribute("aria-hidden", "true");
    };

    const updateSelectedReadout = (day) => {
      if (!readoutEl || !day) return;
      const c = Number(day.count) || 0;
      const label = c === 0 ? "No commits" : `${c} ${c === 1 ? "commit" : "commits"}`;
      readoutEl.innerHTML = `Selected Day: <strong>${escapeHtml(formatReadableDate(day.date))}</strong> — <strong>${escapeHtml(label)}</strong>`;
    };

    const renderVisualizer = (days, isLive) => {
      if (!days || !days.length) return;
      const stats = computeMetrics(days);

      if (syncEl) syncEl.textContent = isLive ? "Live GitHub Contributions" : "Cached Fallback";
      if (totalEl) totalEl.textContent = stats.total.toLocaleString();
      if (bestDayEl) bestDayEl.textContent = String(stats.maxCount);
      if (bestDayDateEl) {
        bestDayDateEl.textContent = stats.maxCount > 0 && stats.maxDate ? formatReadableDate(stats.maxDate) : "No peak yet";
      }
      if (currentStreakEl) currentStreakEl.textContent = `${stats.currentStreak} ${stats.currentStreak === 1 ? "day" : "days"}`;
      if (bestStreakEl) bestStreakEl.textContent = `${stats.bestStreak} ${stats.bestStreak === 1 ? "day" : "days"}`;

      /* Pad leading days so columns align Sunday (row 0) through Saturday (row 6) */
      const firstDow = parseIsoDate(days[0].date).getDay();
      const padded = [];
      for (let p = 0; p < firstDow; p++) padded.push(null);
      days.forEach((d) => padded.push(d));

      const totalWeeks = Math.ceil(padded.length / 7);
      if (monthsEl) {
        let lastMonth = -1;
        const monthCells = [];
        for (let w = 0; w < totalWeeks; w++) {
          const firstDayInWeek = padded.slice(w * 7, w * 7 + 7).find(Boolean);
          if (firstDayInWeek) {
            const m = parseIsoDate(firstDayInWeek.date).getMonth();
            if (m !== lastMonth) {
              monthCells.push(`<span class="heatmap-month-label">${MONTHS[m]}</span>`);
              lastMonth = m;
            } else {
              monthCells.push('<span class="heatmap-month-label"></span>');
            }
          } else {
            monthCells.push('<span class="heatmap-month-label"></span>');
          }
        }
        monthsEl.innerHTML = monthCells.join("");
      }

      heatmapEl.innerHTML = padded
        .map((day) => {
          if (!day) {
            return '<span class="contrib-cell is-empty" aria-hidden="true"></span>';
          }
          const c = Number(day.count) || 0;
          const lvl = Math.min(4, Math.max(0, Number(day.level) || (c === 0 ? 0 : c <= 2 ? 1 : c <= 5 ? 2 : c <= 9 ? 3 : 4)));
          const phrase = formatCommitPhrase(c, day.date);
          return `<button type="button" class="contrib-cell level-${lvl}" data-date="${escapeHtml(day.date)}" data-count="${c}" aria-label="${escapeHtml(phrase)}"></button>`;
        })
        .join("");

      const cells = Array.from(heatmapEl.querySelectorAll("button.contrib-cell"));
      const selectDate = (isoDate, count) => {
        cells.forEach((btn) => btn.classList.toggle("is-selected", btn.getAttribute("data-date") === isoDate));
        updateSelectedReadout({ date: isoDate, count });
      };

      cells.forEach((btn) => {
        const date = btn.getAttribute("data-date");
        const count = Number(btn.getAttribute("data-count")) || 0;
        const phrase = formatCommitPhrase(count, date);

        btn.addEventListener("mouseenter", () => showTooltip(btn, phrase));
        btn.addEventListener("focus", () => showTooltip(btn, phrase));
        btn.addEventListener("mouseleave", hideTooltip);
        btn.addEventListener("blur", hideTooltip);
        btn.addEventListener("click", () => selectDate(date, count));
      });

      /* Pre-select highest activity day or latest day */
      const initialDay = stats.maxCount > 0 ? { date: stats.maxDate, count: stats.maxCount } : days[days.length - 1];
      if (initialDay) selectDate(initialDay.date, initialDay.count);

      /* Last 30 Days Commit Bar Chart */
      const last30 = days.slice(-30);
      const max30 = Math.max(1, ...last30.map((d) => Number(d.count) || 0));
      const sum30 = last30.reduce((acc, d) => acc + (Number(d.count) || 0), 0);

      if (barTotalEl) {
        barTotalEl.textContent = `${sum30} ${sum30 === 1 ? "commit" : "commits"} in 30d`;
      }

      barChartEl.innerHTML = last30
        .map((day) => {
          const c = Number(day.count) || 0;
          const pct = c > 0 ? Math.max(8, Math.round((c / max30) * 100)) : 0;
          const phrase = formatCommitPhrase(c, day.date);
          return `
            <button type="button" class="commit-bar-col" role="listitem" data-bar-date="${escapeHtml(day.date)}" data-bar-count="${c}" title="${escapeHtml(phrase)}" aria-label="${escapeHtml(phrase)}">
              <span class="commit-bar-count">${c > 0 ? c : ""}</span>
              <span class="commit-bar-track">
                <span class="commit-bar-fill ${c === 0 ? "is-zero" : ""}" data-target-height="${c > 0 ? `${pct}%` : "3px"}"></span>
              </span>
            </button>`;
        })
        .join("");

      if (barAxisEl && last30.length) {
        const mid = last30[Math.floor(last30.length / 2)];
        barAxisEl.innerHTML = `
          <span>${escapeHtml(formatReadableDate(last30[0].date))}</span>
          <span>${escapeHtml(formatReadableDate(mid.date))}</span>
          <span>${escapeHtml(formatReadableDate(last30[last30.length - 1].date))}</span>
        `;
      }

      barChartEl.querySelectorAll(".commit-bar-col").forEach((col) => {
        const date = col.getAttribute("data-bar-date");
        const count = Number(col.getAttribute("data-bar-count")) || 0;
        col.addEventListener("click", () => selectDate(date, count));
      });

      const animateBars = () => {
        barChartEl.querySelectorAll("[data-target-height]").forEach((bar) => {
          bar.style.height = bar.getAttribute("data-target-height");
        });
      };

      if (REDUCED_MOTION) {
        animateBars();
      } else {
        requestAnimationFrame(() => requestAnimationFrame(animateBars));
      }
    };

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;

    try {
      const res = await fetch(apiUrl, { cache: "no-store", signal: controller ? controller.signal : undefined });
      if (timeoutId) clearTimeout(timeoutId);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const payload = await res.json();
      if (!payload || !Array.isArray(payload.contributions) || !payload.contributions.length) {
        throw new Error("Empty contributions payload");
      }
      renderVisualizer(payload.contributions, true);
      return true;
    } catch (_) {
      if (timeoutId) clearTimeout(timeoutId);
      renderVisualizer(buildFallbackDataset(), false);
      return false;
    }
  }

  function setupMetricsRefreshControl() {
    const refreshBtn = document.getElementById("gh-refresh-btn");
    const runSync = async (isManual = false) => {
      if (refreshBtn) {
        refreshBtn.disabled = true;
        refreshBtn.classList.add("is-spinning");
      }
      try {
        const [ghLive, contribLive] = await Promise.all([
          setupGitHubMetrics(),
          setupContributionVisualizer()
        ]);
        updateSyncedTimestamp(Boolean(ghLive || contribLive));
        if (isManual) showToast(ghLive || contribLive ? "Live GitHub stats refreshed" : "Using cached snapshot");
      } finally {
        if (refreshBtn) {
          refreshBtn.disabled = false;
          refreshBtn.classList.remove("is-spinning");
        }
      }
    };

    if (refreshBtn) {
      refreshBtn.addEventListener("click", () => runSync(true));
    }
    runSync(false);
  }

  /* --------------------------------------------------------------------------
     9.8 Phase 5: Recruiter View Mode, Interactive Skills Filter & Ctrl+K Palette
     -------------------------------------------------------------------------- */
  function setupRecruiterMode() {
    const btn = document.getElementById("recruiter-mode-toggle");
    if (!btn) return;

    const applyMode = (enabled) => {
      document.body.classList.toggle("recruiter-mode", enabled);
      btn.setAttribute("aria-pressed", String(enabled));
      btn.textContent = enabled ? "Recruiter View: ON" : "Recruiter View";
    };

    const saved = readStorage(localStorage, "portfolio_recruiter_mode") === "1";
    applyMode(saved);

    btn.addEventListener("click", () => {
      const next = !document.body.classList.contains("recruiter-mode");
      applyMode(next);
      writeStorage(localStorage, "portfolio_recruiter_mode", next ? "1" : "0");
      showToast(next ? "Recruiter View enabled — Top 3 projects highlighted" : "Standard interactive view restored");
    });
  }

  function setupSkillsProjectFilter() {
    const bar = document.getElementById("skill-project-filter");
    const status = document.getElementById("skill-filter-status");
    if (!bar) return;

    const featuredSkills = [
      "Python", "PyTorch", "FastAPI", "Flask", "React", "LightGBM",
      "TensorFlow", "NetworkX", "SHAP", "Streamlit", "ReAct Agents", "Grad-CAM"
    ];

    bar.innerHTML = [
      `<button type="button" class="skill-filter-pill is-active" data-skill-filter="All">All Skills</button>`,
      ...featuredSkills.map((s) => `<button type="button" class="skill-filter-pill" data-skill-filter="${escapeHtml(s)}">${escapeHtml(s)}</button>`)
    ].join("");

    const buttons = Array.from(bar.querySelectorAll("[data-skill-filter]"));

    const applySkillFilter = (skill) => {
      buttons.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-skill-filter") === skill));
      const cards = Array.from(document.querySelectorAll(".project-card"));

      if (skill === "All") {
        cards.forEach((c) => {
          c.classList.remove("is-skill-match", "is-skill-dim");
        });
        if (status) status.textContent = "";
        return;
      }

      const q = skill.toLowerCase();
      let matched = 0;
      cards.forEach((c) => {
        const id = c.getAttribute("data-project-id");
        const proj = DATA.projects.find((p) => p.id === id);
        const hay = proj ? [...proj.tags, ...(proj.tools || []), proj.tagline].join(" ").toLowerCase() : "";
        const hit = hay.includes(q);
        c.classList.toggle("is-skill-match", hit);
        c.classList.toggle("is-skill-dim", !hit);
        if (hit) matched++;
      });

      if (status) {
        status.innerHTML = `Highlighted <strong>${matched}</strong> matching ${matched === 1 ? "project" : "projects"} for <code>${escapeHtml(skill)}</code> — <a href="#projects" style="color:#FF6B6B;text-decoration:underline;">Jump to Projects &rarr;</a>`;
      }
    };

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => applySkillFilter(btn.getAttribute("data-skill-filter") || "All"));
    });
  }

  function setupCommandPalette() {
    const overlay = document.getElementById("cmd-palette");
    const trigger = document.getElementById("cmd-palette-trigger");
    const input = document.getElementById("cmd-input");
    const listEl = document.getElementById("cmd-results");
    if (!overlay || !input || !listEl) return;

    const commands = [
      { label: "ATS-Friendly 1-Page Resume (Print / PDF)", category: "Resume", href: "resume.html" },
      { label: "Interactive 3D Contribution Skyline", category: "Lab", href: "skyline/index.html" },
      { label: "TraceRecover Interactive Evidence Lab", category: "Lab", href: "labs/tracerecover/index.html" },
      ...DATA.projects.map((p) => ({
        label: `${p.title} — Engineering Case Study`,
        category: "Case Study",
        href: p.caseStudyUrl || `#projects`
      })),
      ...DATA.research.map((r) => ({
        label: r.title,
        category: "Research",
        href: r.paperPageUrl || "#research"
      })),
      { label: "Note: Designing Self-Healing LLM Agents & Fault Recovery Observability", category: "Writing", href: "writing/self-healing-llm-agents/index.html" },
      { label: "Note: Spatial Risk Routing with H3 Indexing & NetworkX", category: "Writing", href: "writing/spatial-risk-routing-h3-networkx/index.html" },
      { label: "Note: Decentralized Multi-Agent RL for Resilient Traffic Signal Control", category: "Writing", href: "writing/decentralized-marl-traffic-signal-control/index.html" },
      { label: "Jump to Applied AI Systems & MLOps Suite (v1.0.0)", category: "Section", href: "#ai-suite" },
      { label: "Jump to Engineering Notes & Technical Writing", category: "Section", href: "#writing" },
      { label: "Jump to GitHub Engineering Metrics", category: "Section", href: "#metrics" },
      { label: "Jump to Skills & Proficiencies", category: "Section", href: "#skills" },
      { label: "Jump to Contact Form", category: "Section", href: "#contact" },
      { label: "Privacy Notice", category: "Governance", href: "privacy.html" }
    ];

    let activeIdx = 0;
    let filtered = commands.slice();
    let prevFocus = null;

    const renderList = () => {
      const q = input.value.trim().toLowerCase();
      filtered = q
        ? commands.filter((c) => c.label.toLowerCase().includes(q) || c.category.toLowerCase().includes(q))
        : commands.slice();
      activeIdx = Math.min(activeIdx, Math.max(0, filtered.length - 1));

      if (!filtered.length) {
        listEl.innerHTML = `<li style="padding:0.75rem;color:#94A3B8;font-size:0.85rem;">No matching destinations.</li>`;
        return;
      }

      listEl.innerHTML = filtered
        .map(
          (c, i) => `
          <li role="option" aria-selected="${i === activeIdx}">
            <button type="button" class="cmd-item-btn ${i === activeIdx ? "is-active" : ""}" data-cmd-idx="${i}">
              <span>${escapeHtml(c.label)}</span>
              <span class="cmd-item-cat">${escapeHtml(c.category)}</span>
            </button>
          </li>`
        )
        .join("");

      listEl.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-cmd-idx"));
          executeCmd(filtered[idx]);
        });
      });
    };

    const openPalette = () => {
      prevFocus = document.activeElement;
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      input.value = "";
      activeIdx = 0;
      renderList();
      input.focus();
    };

    const closePalette = () => {
      if (!overlay.classList.contains("is-open")) return;
      overlay.classList.remove("is-open");
      overlay.setAttribute("aria-hidden", "true");
      if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
    };

    const executeCmd = (cmd) => {
      if (!cmd) return;
      closePalette();
      if (cmd.href.startsWith("#")) {
        window.location.hash = cmd.href;
      } else {
        window.location.href = cmd.href;
      }
    };

    if (trigger) trigger.addEventListener("click", openPalette);
    overlay.querySelectorAll("[data-cmd-close]").forEach((el) => el.addEventListener("click", closePalette));
    input.addEventListener("input", () => {
      activeIdx = 0;
      renderList();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (overlay.classList.contains("is-open")) closePalette();
        else openPalette();
        return;
      }
      if (!overlay.classList.contains("is-open")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % Math.max(1, filtered.length);
        renderList();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length);
        renderList();
      } else if (e.key === "Enter" && filtered[activeIdx]) {
        e.preventDefault();
        executeCmd(filtered[activeIdx]);
      } else if (e.key === "Tab") {
        const focusables = overlay.querySelectorAll("input, button:not([disabled])");
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. Initialization
     -------------------------------------------------------------------------- */
  function init() {
    if (!DATA) return;
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    hydrateProfile();
    setupAvatarFallback();
    hydrateAbout();
    hydrateSkills();
    hydrateDomains();
    renderProjects("All");
    hydrateTimeline();
    hydrateResearch();
    renderCertifications("All");
    hydrateContact();

    setupThemeToggle();
    setupMobileDrawer();
    setupProjectFilters();
    setupCertFilters();
    setupProjectModal();
    setupContactForm();
    setupTypingAnimation();
    setupHeroParticles();
    setupScrollEffects();
    setupVisitorCounter();
    setupMetricsRefreshControl();
    initWeatherWidget("oneui-weather-root");
    initGitHubSidebar(DATA);
    setupRecruiterMode();
    setupSkillsProjectFilter();
    setupCommandPalette();

    const loader = document.getElementById("page-loader");
    if (loader) {
      requestAnimationFrame(() => {
        loader.classList.add("is-hidden");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
