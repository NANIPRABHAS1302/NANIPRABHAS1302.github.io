/**
 * Phase 2: Animated GitHub Sidebar (Vanilla ES Module)
 * Official MIT Octicons mark-github inline SVG, original floating tech-island SVG,
 * ambient orbiting marks, 1h cached live GitHub stats, and sliding scroll-spy indicator.
 */

const STATS_CACHE_KEY = "nani_sidebar_gh_stats_v1";
const ONE_HOUR_MS = 60 * 60 * 1000;
const REDUCED_MOTION =
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Official MIT-licensed Octicons mark-github (16x16 viewBox) */
const OCTICON_MARK = `<svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"/></svg>`;

const NAV_ITEMS = [
  { id: "about", label: "About", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>' },
  { id: "metrics", label: "Metrics", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>' },
  { id: "skills", label: "Skills", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>' },
  { id: "projects", label: "Projects", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>' },
  { id: "experience", label: "Experience", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>' },
  { id: "research", label: "Research", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' },
  { id: "contact", label: "Contact", icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' }
];

function readCache() {
  try {
    const raw = localStorage.getItem(STATS_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

function writeCache(val) {
  try {
    localStorage.setItem(STATS_CACHE_KEY, JSON.stringify(val));
  } catch (_) {
    /* ignore */
  }
}

function countUp(el, target) {
  if (!el) return;
  const num = Number(target);
  if (!Number.isFinite(num)) {
    el.textContent = String(target);
    return;
  }
  if (REDUCED_MOTION || num <= 0) {
    el.textContent = num.toLocaleString();
    return;
  }
  const start = performance.now();
  const duration = 700;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(num * eased).toLocaleString();
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function buildFloatingIslandSvg() {
  return `<svg class="sidebar-island-svg" viewBox="0 0 240 100" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="islandRock" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E293B"/>
        <stop offset="55%" stop-color="#0F172A"/>
        <stop offset="100%" stop-color="#070A10"/>
      </linearGradient>
      <linearGradient id="islandTop" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#DC2626"/>
        <stop offset="50%" stop-color="#EF4444"/>
        <stop offset="100%" stop-color="#38BDF8"/>
      </linearGradient>
      <radialGradient id="islandShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#DC2626" stop-opacity="0.34"/>
        <stop offset="100%" stop-color="#DC2626" stop-opacity="0"/>
      </radialGradient>
    </defs>

    <!-- Ambient Glow Shadow -->
    <ellipse cx="120" cy="88" rx="68" ry="8" fill="url(#islandShadow)"/>

    <!-- Floating Obsidian Rock Shards -->
    <polygon class="island-shard-1" points="32,56 44,50 48,62 36,68" fill="#1E293B" stroke="#EF4444" stroke-opacity="0.45" stroke-width="1"/>
    <polygon class="island-shard-2" points="196,48 210,54 204,66 192,60" fill="#1E293B" stroke="#38BDF8" stroke-opacity="0.45" stroke-width="1"/>

    <!-- Main Tech-Island Platform -->
    <g class="island-body">
      <polygon points="56,48 120,30 184,48 120,64" fill="#161F30" stroke="url(#islandTop)" stroke-width="1.5"/>
      <polygon points="56,48 120,64 120,84 74,70" fill="url(#islandRock)"/>
      <polygon points="184,48 120,64 120,84 166,70" fill="#0B1120"/>
      <!-- Glowing Circuit Traces -->
      <path d="M84,48 L104,48 L112,42 L128,42 L136,48 L156,48" stroke="#38BDF8" stroke-width="1.4" stroke-linecap="round" opacity="0.85"/>
      <path d="M96,54 L112,54 L120,48 L144,54" stroke="#EF4444" stroke-width="1.4" stroke-linecap="round" opacity="0.9"/>
      <circle cx="120" cy="48" r="3.2" fill="#F87171"/>
      <circle cx="84" cy="48" r="2" fill="#38BDF8"/>
      <circle cx="156" cy="48" r="2" fill="#38BDF8"/>
    </g>

    <!-- Rising Energy Particles -->
    <circle class="island-particle p1" cx="92" cy="42" r="2" fill="#F87171"/>
    <circle class="island-particle p2" cx="120" cy="34" r="2.2" fill="#38BDF8"/>
    <circle class="island-particle p3" cx="148" cy="42" r="1.8" fill="#FCA5A5"/>
  </svg>`;
}

export function initGitHubSidebar(data) {
  if (!data || !data.profile) return;
  const p = data.profile;
  const username = (p.githubMetrics && p.githubMetrics.username) || "NANIPRABHAS1302";

  document.body.classList.add("has-gh-sidebar");

  const backdrop = document.createElement("div");
  backdrop.id = "gh-sidebar-backdrop";
  backdrop.className = "gh-sidebar-backdrop";
  backdrop.setAttribute("aria-hidden", "true");

  const fab = document.createElement("button");
  fab.id = "gh-sidebar-mobile-fab";
  fab.type = "button";
  fab.className = "sidebar-mobile-fab";
  fab.setAttribute("aria-label", "Open GitHub profile sidebar");
  fab.setAttribute("aria-expanded", "false");
  fab.setAttribute("aria-controls", "gh-sidebar");
  fab.innerHTML = `${OCTICON_MARK}<span>Profile</span>`;

  const aside = document.createElement("aside");
  aside.id = "gh-sidebar";
  aside.className = "gh-sidebar";
  aside.setAttribute("aria-label", "GitHub developer profile sidebar");
  aside.innerHTML = `
    <div class="sidebar-ambient-marks" aria-hidden="true">
      <span class="ambient-mark m1">${OCTICON_MARK}</span>
      <span class="ambient-mark m2">${OCTICON_MARK}</span>
      <span class="ambient-mark m3">${OCTICON_MARK}</span>
      <span class="ambient-mark m4">${OCTICON_MARK}</span>
    </div>

    <div class="gh-sidebar-inner">
      <button type="button" id="gh-sidebar-toggle" class="sidebar-rail-toggle" aria-label="Toggle sidebar width" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>

      <div class="sidebar-hero-stage" id="gh-sidebar-stage">
        <div class="sidebar-octocat-wrap" id="gh-sidebar-mark" title="NANIPRABHAS1302 on GitHub">
          ${OCTICON_MARK}
        </div>
        <div class="sidebar-island-stage">
          ${buildFloatingIslandSvg()}
          <img
            id="gh-sidebar-mascot"
            class="island-mascot-img is-hidden"
            alt="Developer mascot"
            width="52"
            height="52"
          />
        </div>
      </div>

      <div class="sidebar-identity">
        <img src="assets/sukuna-full.jpg" alt="Nani GitHub Avatar" class="sidebar-avatar" width="44" height="44" decoding="async" />
        <div class="sidebar-id-copy">
          <span class="sidebar-name">Nani · ${username}</span>
          <span class="sidebar-role">AI/ML · Full-Stack · Researcher</span>
          <span class="sidebar-status-line"><span class="pulse-dot" aria-hidden="true"></span>Open to Internships</span>
        </div>
      </div>

      <div class="sidebar-stats-grid" aria-label="Live GitHub account stats">
        <div class="sidebar-stat-box">
          <span class="sidebar-stat-val" id="sb-repos">--</span>
          <span class="sidebar-stat-lbl">Repos</span>
        </div>
        <div class="sidebar-stat-box">
          <span class="sidebar-stat-val" id="sb-stars">--</span>
          <span class="sidebar-stat-lbl">Stars</span>
        </div>
        <div class="sidebar-stat-box">
          <span class="sidebar-stat-val" id="sb-followers">--</span>
          <span class="sidebar-stat-lbl">Followers</span>
        </div>
        <div class="sidebar-stat-box">
          <span class="sidebar-stat-val" id="sb-following">--</span>
          <span class="sidebar-stat-lbl">Following</span>
        </div>
      </div>

      <nav class="sidebar-nav" id="gh-sidebar-nav" aria-label="Sidebar section navigation">
        <span class="sidebar-active-indicator" id="gh-sidebar-indicator" aria-hidden="true"></span>
        ${NAV_ITEMS.map(
          (item) => `
          <a href="#${item.id}" class="sidebar-nav-link" data-sb-target="${item.id}" title="${item.label}">
            ${item.icon}
            <span class="sidebar-nav-text">${item.label}</span>
          </a>`
        ).join("")}
      </nav>

      <div class="sidebar-actions">
        <a href="${p.links.github}" target="_blank" rel="noopener noreferrer" class="sidebar-action-btn is-primary" title="Follow on GitHub">
          ${OCTICON_MARK}
          <span class="sidebar-action-text">Follow on GitHub</span>
        </a>
        <a href="${p.links.linkedin}" target="_blank" rel="noopener noreferrer" class="sidebar-action-btn" title="LinkedIn">
          <span class="sidebar-action-text">LinkedIn</span>
        </a>
        <a href="mailto:${p.links.email}" class="sidebar-action-btn" title="Email">
          <span class="sidebar-action-text">Email</span>
        </a>
        <a href="${p.resumePath}" download class="sidebar-action-btn" style="grid-column: 1 / -1;" title="Download Resume">
          <span class="sidebar-action-text">Download Resume</span>
        </a>
      </div>
    </div>
  `;

  document.body.prepend(backdrop);
  document.body.prepend(aside);
  document.body.append(fab);

  /* Optional mascot slot: only reveal if assets/mascot.png exists (probed via Image/load) */
  const mascotImg = document.getElementById("gh-sidebar-mascot");
  if (mascotImg && p.mascotPath) {
    mascotImg.addEventListener("load", () => {
      if (mascotImg.naturalWidth > 0) mascotImg.classList.remove("is-hidden");
    });
    mascotImg.addEventListener("error", () => mascotImg.classList.add("is-hidden"));
    mascotImg.src = p.mascotPath;
  }

  /* 3D Mouse Parallax Tilt on GitHub Mark */
  const stage = document.getElementById("gh-sidebar-stage");
  const mark = document.getElementById("gh-sidebar-mark");
  if (stage && mark && !REDUCED_MOTION && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      mark.style.transform = `rotateX(${(-dy * 18).toFixed(1)}deg) rotateY(${(dx * 18).toFixed(1)}deg)`;
    });
    stage.addEventListener("mouseleave", () => {
      mark.style.transform = "";
    });
  }

  /* Tablet Expand / Mobile Bottom Sheet Controls */
  const toggleBtn = document.getElementById("gh-sidebar-toggle");
  const closeMobile = () => {
    aside.classList.remove("is-mobile-open");
    backdrop.classList.remove("is-open");
    fab.setAttribute("aria-expanded", "false");
  };

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        closeMobile();
      } else {
        const expanded = aside.classList.toggle("is-expanded");
        toggleBtn.setAttribute("aria-expanded", String(expanded));
      }
    });
  }

  fab.addEventListener("click", () => {
    const open = !aside.classList.contains("is-mobile-open");
    aside.classList.toggle("is-mobile-open", open);
    backdrop.classList.toggle("is-open", open);
    fab.setAttribute("aria-expanded", String(open));
  });

  backdrop.addEventListener("click", closeMobile);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && aside.classList.contains("is-mobile-open")) {
      closeMobile();
      fab.focus();
    }
  });

  /* Scroll-Spy + Sliding Crimson Active Indicator */
  const navLinks = Array.from(aside.querySelectorAll(".sidebar-nav-link"));
  const indicator = document.getElementById("gh-sidebar-indicator");

  const setActiveNav = (sectionId) => {
    let activeLink = null;
    navLinks.forEach((link) => {
      const match = link.getAttribute("data-sb-target") === sectionId;
      link.classList.toggle("is-active", match);
      if (match) activeLink = link;
    });
    if (indicator && activeLink) {
      indicator.style.transform = `translateY(${activeLink.offsetTop}px)`;
      indicator.style.height = `${activeLink.offsetHeight}px`;
      indicator.classList.add("is-visible");
    }
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveNav(link.getAttribute("data-sb-target"));
      if (window.innerWidth < 768) closeMobile();
    });
  });

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -58% 0px" }
    );
    NAV_ITEMS.forEach((item) => {
      const sec = document.getElementById(item.id);
      if (sec) spy.observe(sec);
    });
  }

  /* Live GitHub Stats (1-hour localStorage cache) */
  const renderStats = (s) => {
    countUp(document.getElementById("sb-repos"), s.repos);
    countUp(document.getElementById("sb-stars"), s.stars);
    countUp(document.getElementById("sb-followers"), s.followers);
    countUp(document.getElementById("sb-following"), s.following);
  };

  const loadSidebarStats = async () => {
    const cached = readCache();
    if (cached && cached.stats && Date.now() - cached.savedAt < ONE_HOUR_MS) {
      renderStats(cached.stats);
      return;
    }

    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 3000) : null;

    try {
      const [uRes, rRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
          signal: controller ? controller.signal : undefined
        }),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`, {
          signal: controller ? controller.signal : undefined
        })
      ]);
      if (timer) clearTimeout(timer);
      if (!uRes.ok || !rRes.ok) throw new Error("GitHub API error");
      const user = await uRes.json();
      const repos = await rRes.json();
      const totalStars = Array.isArray(repos)
        ? repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0)
        : 0;
      const stats = {
        repos: user.public_repos ?? 0,
        followers: user.followers ?? 0,
        following: user.following ?? 0,
        stars: totalStars
      };
      writeCache({ savedAt: Date.now(), stats });
      renderStats(stats);
    } catch (_) {
      if (timer) clearTimeout(timer);
      if (cached && cached.stats) {
        renderStats(cached.stats);
        return;
      }
      try {
        const fbRes = await fetch("data/fallback-metrics.json");
        if (fbRes.ok) {
          const fb = await fbRes.json();
          if (fb.github) {
            renderStats({
              repos: fb.github.public_repos ?? 37,
              stars: fb.github.stars ?? 0,
              followers: fb.github.followers ?? 2,
              following: fb.github.following ?? 1
            });
            return;
          }
        }
      } catch (__) {
        /* ignore */
      }
      renderStats({ repos: 37, stars: 0, followers: 2, following: 1 });
    }
  };

  loadSidebarStats();
}
