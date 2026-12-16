/**
 * Interactive Obsidian & Crimson Contribution Skyline Explorer
 * Fetches live public daily-activity.json from NANIPRABHAS1302/NANIPRABHAS1302
 * with automatic local fallback (../data/daily-activity-fallback.json).
 * Zero innerHTML on remote data; full keyboard & screen-reader accessibility.
 */
(function () {
  "use strict";

  const LIVE_DATA_URL =
    "https://raw.githubusercontent.com/NANIPRABHAS1302/NANIPRABHAS1302/main/assets/daily-activity.json";
  const FALLBACK_DATA_URL = "../data/daily-activity-fallback.json";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const TIERS = [
    { top: "#161B22", left: "#0D1117", right: "#11161E", rim: null },
    { top: "#4C0519", left: "#2B030E", right: "#3A0413", rim: null },
    { top: "#881337", left: "#520B21", right: "#6C0F2B", rim: null },
    { top: "#BE123C", left: "#780B26", right: "#9A0E31", rim: null },
    { top: "#E11D48", left: "#8F102D", right: "#B81439", rim: "#FB7185" }
  ];

  const state = {
    raw: null,
    daysByDate: new Map(),
    calendar: [],
    monthFilter: "all",
    repoFilter: "all",
    viewMode: "isometric",
    selectedDate: null,
    lastFocusedEl: null,
    navOrder: []
  };

  const els = {
    sourceBadge: document.getElementById("sky-source-badge"),
    monthSelect: document.getElementById("skyline-month-filter"),
    repoSelect: document.getElementById("skyline-repo-filter"),
    resetBtn: document.getElementById("skyline-reset-btn"),
    isoBtn: document.getElementById("view-isometric-btn"),
    barBtn: document.getElementById("view-bar-btn"),
    kpiTotal: document.getElementById("kpi-total"),
    kpiActiveDays: document.getElementById("kpi-active-days"),
    kpiBreakdown: document.getElementById("kpi-breakdown"),
    kpiPeak: document.getElementById("kpi-peak"),
    stage: document.getElementById("skyline-stage"),
    svg: document.getElementById("skyline-svg"),
    tooltip: document.getElementById("skyline-tooltip"),
    stageSummary: document.getElementById("sky-stage-summary"),
    updatedAt: document.getElementById("sky-updated-at"),
    activeChips: document.getElementById("sky-active-chips"),
    recentCount: document.getElementById("recent-days-count"),
    drawer: document.getElementById("day-drawer"),
    backdrop: document.getElementById("day-drawer-backdrop"),
    drawerDate: document.getElementById("drawer-date-title"),
    drawerTotals: document.getElementById("drawer-totals"),
    drawerRepoList: document.getElementById("drawer-repo-list"),
    drawerClose: document.getElementById("drawer-close-btn"),
    liveStatus: document.getElementById("sky-live-status")
  };

  function svgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== null && v !== undefined) node.setAttribute(k, String(v));
      }
    }
    return node;
  }

  function formatDateLabel(dateStr, includeWeekday) {
    const parts = dateStr.split("-").map(Number);
    if (parts.length !== 3) return dateStr;
    const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    const opts = includeWeekday
      ? { weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }
      : { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" };
    return new Intl.DateTimeFormat("en-US", opts).format(dt);
  }

  function formatMonthLabel(ym) {
    const [y, m] = ym.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, 1));
    return new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(dt);
  }

  function isSafeGitHubUrl(url) {
    return typeof url === "string" && /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+/.test(url);
  }

  async function loadActivityData() {
    let payload = null;
    let modeLabel = "Live GitHub Feed";

    const isLocalHost =
      window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost";

    if (!isLocalHost) {
      try {
        const res = await fetch(LIVE_DATA_URL, { cache: "no-store" });
        if (res.ok) {
          const candidate = await res.json();
          if (candidate && Array.isArray(candidate.calendar) && Array.isArray(candidate.days)) {
            payload = candidate;
          }
        }
      } catch (_) {
        /* Fallback cleanly below */
      }
    }

    if (!payload) {
      try {
        const res = await fetch(FALLBACK_DATA_URL, { cache: "no-store" });
        if (res.ok) {
          payload = await res.json();
          modeLabel = isLocalHost ? "Verified Local Snapshot" : "Cached Snapshot";
        }
      } catch (_) {
        /* Try live URL if local fetch failed */
      }
    }

    if (!payload && isLocalHost) {
      try {
        const res = await fetch(LIVE_DATA_URL, { cache: "no-store" });
        if (res.ok) {
          payload = await res.json();
          modeLabel = "Live GitHub Feed";
        }
      } catch (_) {
        /* Exhausted */
      }
    }

    if (!payload) {
      els.sourceBadge.textContent = "Unavailable";
      els.stageSummary.textContent = "Unable to load daily activity data.";
      return;
    }

    state.raw = payload;
    state.calendar = (payload.calendar || []).slice().sort((a, b) => a.date.localeCompare(b.date));
    state.daysByDate.clear();
    for (const day of payload.days || []) {
      state.daysByDate.set(day.date, day);
    }

    els.sourceBadge.textContent = modeLabel;
    if (payload.updated_at_ist) {
      els.updatedAt.textContent = "Updated " + payload.updated_at_ist;
    }

    populateFilters();
    renderAll();
  }

  function populateFilters() {
    const months = Array.from(new Set(state.calendar.map((d) => d.date.slice(0, 7)))).sort().reverse();
    els.monthSelect.textContent = "";
    const allMonthOpt = document.createElement("option");
    allMonthOpt.value = "all";
    allMonthOpt.textContent = "All Months (365d)";
    els.monthSelect.appendChild(allMonthOpt);

    for (const ym of months) {
      const opt = document.createElement("option");
      opt.value = ym;
      opt.textContent = formatMonthLabel(ym);
      els.monthSelect.appendChild(opt);
    }

    const repoTotals = new Map();
    for (const day of state.daysByDate.values()) {
      for (const r of day.repos || []) {
        const sum = (r.commits || 0) + (r.prs || 0) + (r.issues || 0);
        repoTotals.set(r.name, (repoTotals.get(r.name) || 0) + sum);
      }
    }
    const sortedRepos = Array.from(repoTotals.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

    els.repoSelect.textContent = "";
    const allRepoOpt = document.createElement("option");
    allRepoOpt.value = "all";
    allRepoOpt.textContent = "All Public Repositories (" + sortedRepos.length + ")";
    els.repoSelect.appendChild(allRepoOpt);

    for (const [name, total] of sortedRepos) {
      const opt = document.createElement("option");
      opt.value = name;
      opt.textContent = name + " (" + total + ")";
      els.repoSelect.appendChild(opt);
    }
  }

  function getFilteredDayView(dateStr) {
    const monthMatch = state.monthFilter === "all" || dateStr.startsWith(state.monthFilter);
    const rawDay = state.daysByDate.get(dateStr);
    if (!rawDay) {
      return { date: dateStr, inScope: monthMatch, total: 0, commits: 0, prs: 0, issues: 0, repos: [] };
    }

    const repos =
      state.repoFilter === "all"
        ? rawDay.repos || []
        : (rawDay.repos || []).filter((r) => r.name === state.repoFilter);

    let commits = 0;
    let prs = 0;
    let issues = 0;
    for (const r of repos) {
      commits += r.commits || 0;
      prs += r.prs || 0;
      issues += r.issues || 0;
    }
    const total = commits + prs + issues;
    const inScope = monthMatch && (state.repoFilter === "all" || total > 0);
    return { date: dateStr, inScope, total, commits, prs, issues, repos };
  }

  function computeThresholds(counts) {
    const nz = counts.filter((c) => c > 0).sort((a, b) => a - b);
    if (!nz.length) return [1, 3, 6];
    const q1 = Math.max(1, nz[Math.floor(nz.length * 0.35)]);
    const q2 = Math.max(q1 + 1, nz[Math.floor(nz.length * 0.7)]);
    const q3 = Math.max(q2 + 1, nz[Math.floor(nz.length * 0.9)]);
    return [q1, q2, q3];
  }

  function classifyTier(count, thresholds) {
    if (count <= 0) return 0;
    if (count <= thresholds[0]) return 1;
    if (count <= thresholds[1]) return 2;
    if (count <= thresholds[2]) return 3;
    return 4;
  }

  function showTooltip(dayView, anchorEl) {
    els.tooltip.textContent = "";
    const dateSpan = document.createElement("span");
    dateSpan.className = "sky-tooltip-date";
    dateSpan.textContent = formatDateLabel(dayView.date, true);

    const countSpan = document.createElement("span");
    const plural = dayView.total === 1 ? "contribution" : "contributions";
    countSpan.textContent = dayView.total + " public " + plural;

    const subSpan = document.createElement("span");
    subSpan.className = "sky-tooltip-sub";
    if (dayView.repos.length > 0) {
      subSpan.textContent =
        dayView.repos.length + (dayView.repos.length === 1 ? " repo · Click to inspect" : " repos · Click to inspect");
    } else {
      subSpan.textContent = "No public activity";
    }

    els.tooltip.appendChild(dateSpan);
    els.tooltip.appendChild(countSpan);
    els.tooltip.appendChild(subSpan);
    els.tooltip.hidden = false;

    const stageRect = els.stage.getBoundingClientRect();
    const elRect = anchorEl.getBoundingClientRect();
    const tipRect = els.tooltip.getBoundingClientRect();
    let left = elRect.left - stageRect.left + elRect.width / 2 - tipRect.width / 2;
    let top = elRect.top - stageRect.top - tipRect.height - 10;

    left = Math.max(8, Math.min(stageRect.width - tipRect.width - 8, left));
    if (top < 8) top = Math.min(stageRect.height - tipRect.height - 8, elRect.bottom - stageRect.top + 8);

    els.tooltip.style.left = left + "px";
    els.tooltip.style.top = top + "px";
  }

  function hideTooltip() {
    els.tooltip.hidden = true;
  }

  function openDayDrawer(dateStr, triggerEl) {
    state.selectedDate = dateStr;
    state.lastFocusedEl = triggerEl || document.activeElement;
    const view = getFilteredDayView(dateStr);

    // Highlight selected prism & chip
    els.svg.querySelectorAll(".sky-prism.is-selected").forEach((n) => n.classList.remove("is-selected"));
    const prism = els.svg.querySelector('.sky-prism[data-date="' + dateStr + '"]');
    if (prism) prism.classList.add("is-selected");

    els.activeChips.querySelectorAll(".sky-chip.is-selected").forEach((n) => n.classList.remove("is-selected"));
    const chip = els.activeChips.querySelector('.sky-chip[data-date="' + dateStr + '"]');
    if (chip) chip.classList.add("is-selected");

    els.drawerDate.textContent = formatDateLabel(dateStr, true);
    els.drawerTotals.textContent = "";

    const statPills = [
      { text: view.total + " Total", primary: true },
      { text: view.commits + " Commits", primary: false },
      { text: view.prs + " PRs", primary: false },
      { text: view.issues + " Issues", primary: false }
    ];
    for (const pill of statPills) {
      const span = document.createElement("span");
      span.className = "sky-pill-stat" + (pill.primary ? " is-primary" : "");
      span.textContent = pill.text;
      els.drawerTotals.appendChild(span);
    }

    els.drawerRepoList.textContent = "";
    if (!view.repos.length) {
      const emptyLi = document.createElement("li");
      emptyLi.className = "sky-repo-item";
      emptyLi.textContent = "No matching public repository activity on this date.";
      els.drawerRepoList.appendChild(emptyLi);
    } else {
      for (const repo of view.repos) {
        const li = document.createElement("li");
        li.className = "sky-repo-item";

        if (isSafeGitHubUrl(repo.url)) {
          const a = document.createElement("a");
          a.className = "sky-repo-link";
          a.href = repo.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = repo.name + " \u2197";
          li.appendChild(a);
        } else {
          const span = document.createElement("span");
          span.className = "sky-repo-link";
          span.textContent = repo.name;
          li.appendChild(span);
        }

        const metrics = document.createElement("div");
        metrics.className = "sky-repo-metrics";
        for (const [label, val] of [
          ["Commits", repo.commits || 0],
          ["PRs", repo.prs || 0],
          ["Issues", repo.issues || 0]
        ]) {
          const m = document.createElement("span");
          m.textContent = val + " " + label;
          metrics.appendChild(m);
        }
        li.appendChild(metrics);
        els.drawerRepoList.appendChild(li);
      }
    }

    els.backdrop.hidden = false;
    els.drawer.hidden = false;
    els.drawer.setAttribute("aria-hidden", "false");
    els.drawerClose.focus();
    els.liveStatus.textContent =
      "Opened detail panel for " + formatDateLabel(dateStr, false) + " with " + view.total + " public contributions.";
  }

  function closeDayDrawer() {
    if (els.drawer.hidden) return;
    els.drawer.hidden = true;
    els.backdrop.hidden = true;
    els.drawer.setAttribute("aria-hidden", "true");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
    }
  }

  function handlePrismKeydown(ev, dateStr) {
    const idx = state.navOrder.indexOf(dateStr);
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      openDayDrawer(dateStr, ev.currentTarget);
      return;
    }
    let nextIdx = -1;
    if (ev.key === "ArrowRight") nextIdx = Math.min(state.navOrder.length - 1, idx + 7);
    else if (ev.key === "ArrowLeft") nextIdx = Math.max(0, idx - 7);
    else if (ev.key === "ArrowDown") nextIdx = Math.min(state.navOrder.length - 1, idx + 1);
    else if (ev.key === "ArrowUp") nextIdx = Math.max(0, idx - 1);

    if (nextIdx >= 0 && nextIdx !== idx) {
      ev.preventDefault();
      const targetDate = state.navOrder[nextIdx];
      const targetNode = els.svg.querySelector('.sky-prism[data-date="' + targetDate + '"]');
      if (targetNode) targetNode.focus();
    }
  }

  function bindInteractiveHandlers(groupEl, dayView) {
    groupEl.addEventListener("mouseenter", () => showTooltip(dayView, groupEl));
    groupEl.addEventListener("mouseleave", hideTooltip);
    groupEl.addEventListener("focus", () => showTooltip(dayView, groupEl));
    groupEl.addEventListener("blur", hideTooltip);
    groupEl.addEventListener("click", () => openDayDrawer(dayView.date, groupEl));
    groupEl.addEventListener("keydown", (ev) => handlePrismKeydown(ev, dayView.date));
  }

  function renderAll() {
    const views = state.calendar.map((cell) => {
      const v = getFilteredDayView(cell.date);
      v.weekday = cell.weekday;
      return v;
    });

    // Update KPI cards
    let totalContribs = 0;
    let activeDays = 0;
    let totalCommits = 0;
    let totalPrs = 0;
    let totalIssues = 0;
    let peakDay = null;
    const activeViews = [];

    for (const v of views) {
      if (!v.inScope) continue;
      if (v.total > 0) {
        totalContribs += v.total;
        activeDays += 1;
        totalCommits += v.commits;
        totalPrs += v.prs;
        totalIssues += v.issues;
        activeViews.push(v);
        if (!peakDay || v.total > peakDay.total) peakDay = v;
      }
    }

    els.kpiTotal.textContent = totalContribs.toLocaleString("en-US");
    els.kpiActiveDays.textContent = activeDays + (activeDays === 1 ? " day" : " days");
    els.kpiBreakdown.textContent = totalCommits + " · " + totalPrs + " · " + totalIssues;
    els.kpiPeak.textContent = peakDay ? peakDay.total + " (" + formatDateLabel(peakDay.date, false) + ")" : "0";

    const hasFilters = state.monthFilter !== "all" || state.repoFilter !== "all";
    els.resetBtn.hidden = !hasFilters;

    const scopeParts = [];
    scopeParts.push(state.monthFilter === "all" ? "Last 365 days" : formatMonthLabel(state.monthFilter));
    if (state.repoFilter !== "all") scopeParts.push(state.repoFilter);
    els.stageSummary.textContent =
      scopeParts.join(" · ") + " · " + totalContribs + " public contributions across " + activeDays + " active days";

    // Render SVG Skyline
    els.svg.textContent = "";
    hideTooltip();

    const maxCount = Math.max(1, ...views.map((v) => (v.inScope ? v.total : 0)));
    const thresholds = computeThresholds(views.filter((v) => v.inScope).map((v) => v.total));
    state.navOrder = views.map((v) => v.date);

    if (state.viewMode === "isometric") {
      renderIsometricSvg(views, maxCount, thresholds);
    } else {
      renderBarSvg(views, maxCount, thresholds);
    }

    // Render Active Day Quick Chips (newest first)
    els.activeChips.textContent = "";
    const chipsToShow = activeViews.slice().sort((a, b) => b.date.localeCompare(a.date));
    els.recentCount.textContent = chipsToShow.length + " active days matching filter";

    if (!chipsToShow.length) {
      const msg = document.createElement("span");
      msg.className = "sky-stage-meta";
      msg.textContent = "No active public contribution days match the selected filters.";
      els.activeChips.appendChild(msg);
    } else {
      for (const item of chipsToShow) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sky-chip" + (state.selectedDate === item.date ? " is-selected" : "");
        btn.setAttribute("data-date", item.date);

        const dtSpan = document.createElement("span");
        dtSpan.textContent = formatDateLabel(item.date, false);
        const cntSpan = document.createElement("span");
        cntSpan.className = "sky-chip-count";
        cntSpan.textContent = String(item.total);

        btn.appendChild(dtSpan);
        btn.appendChild(cntSpan);
        btn.addEventListener("click", () => openDayDrawer(item.date, btn));
        els.activeChips.appendChild(btn);
      }
    }
  }

  function renderIsometricSvg(views, maxCount, thresholds) {
    // Group flat chronological calendar into weeks (Sunday = 0 starts each new week)
    const weeks = [];
    let currentWeek = [];
    for (const v of views) {
      if (v.weekday === 0 && currentWeek.length > 0) {
        weeks.push(currentWeek);
        currentWeek = [];
      }
      currentWeek.push(v);
    }
    if (currentWeek.length > 0) weeks.push(currentWeek);

    const numWeeks = Math.max(weeks.length, 1);
    const stepWx = 13.0;
    const stepWy = 3.45;
    const stepDx = 12.2;
    const stepDy = 6.6;
    const halfW = 5.75;
    const halfH = 2.9;
    const originX = 176.0;
    const originY = 148.0;

    // Platform base slab
    const pTopX = originX;
    const pTopY = originY - 12;
    const pRightX = originX + (numWeeks - 1) * stepWx + 16;
    const pRightY = originY + (numWeeks - 1) * stepWy + 2;
    const pBotX = originX + (numWeeks - 1) * stepWx - 6 * stepDx;
    const pBotY = originY + (numWeeks - 1) * stepWy + 6 * stepDy + 16;
    const pLeftX = originX - 6 * stepDx - 16;
    const pLeftY = originY + 6 * stepDy + 2;

    els.svg.appendChild(
      svgEl("polygon", {
        points: `${pTopX.toFixed(1)},${pTopY.toFixed(1)} ${pRightX.toFixed(1)},${pRightY.toFixed(1)} ${pBotX.toFixed(1)},${pBotY.toFixed(1)} ${pLeftX.toFixed(1)},${pLeftY.toFixed(1)}`,
        fill: "#090B10",
        stroke: "#21262D",
        "stroke-width": "1"
      })
    );

    const groupRoot = svgEl("g", { id: "iso-prisms" });
    for (let wIdx = 0; wIdx < weeks.length; wIdx++) {
      const sortedWeek = weeks[wIdx].slice().sort((a, b) => a.weekday - b.weekday);
      for (const v of sortedWeek) {
        const dIdx = v.weekday;
        const count = v.inScope ? v.total : 0;
        const tier = classifyTier(count, thresholds);
        const h = count <= 0 ? 4.2 : 11.0 + Math.pow(count / maxCount, 0.52) * 102.0;

        const cx = originX + wIdx * stepWx - dIdx * stepDx;
        const cy = originY + wIdx * stepWy + dIdx * stepDy;

        const tx = cx;
        const ty = cy - h - halfH;
        const rx = cx + halfW;
        const ry = cy - h;
        const bx = cx;
        const by = cy - h + halfH;
        const lx = cx - halfW;
        const ly = cy - h;

        const palette = TIERS[tier];
        const cls =
          "sky-prism" +
          (!v.inScope ? " is-dim" : "") +
          (state.selectedDate === v.date ? " is-selected" : "");

        const g = svgEl("g", {
          class: cls,
          role: "button",
          tabindex: v.inScope && count > 0 ? "0" : "-1",
          "data-date": v.date,
          "aria-label": `${formatDateLabel(v.date, false)}: ${count} public contributions. Press Enter to inspect.`
        });

        g.appendChild(
          svgEl("polygon", {
            points: `${lx.toFixed(1)},${ly.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${bx.toFixed(1)},${(cy + halfH).toFixed(1)} ${lx.toFixed(1)},${cy.toFixed(1)}`,
            fill: palette.left
          })
        );
        g.appendChild(
          svgEl("polygon", {
            points: `${bx.toFixed(1)},${by.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)} ${rx.toFixed(1)},${cy.toFixed(1)} ${bx.toFixed(1)},${(cy + halfH).toFixed(1)}`,
            fill: palette.right
          })
        );
        g.appendChild(
          svgEl("polygon", {
            points: `${tx.toFixed(1)},${ty.toFixed(1)} ${rx.toFixed(1)},${ry.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)}`,
            fill: palette.top,
            stroke: palette.rim || "none",
            "stroke-width": palette.rim ? "0.7" : "0"
          })
        );

        bindInteractiveHandlers(g, v);
        groupRoot.appendChild(g);
      }
    }
    els.svg.appendChild(groupRoot);
  }

  function renderBarSvg(views, maxCount, thresholds) {
    const scoped = state.monthFilter === "all" ? views : views.filter((v) => v.date.startsWith(state.monthFilter));
    const padX = 36;
    const baseY = 382;
    const plotW = 960 - padX * 2;
    const plotH = 316;

    // Subtle horizontal gridlines
    for (let i = 0; i <= 4; i++) {
      const y = baseY - (plotH * i) / 4;
      els.svg.appendChild(
        svgEl("line", {
          x1: padX,
          y1: y.toFixed(1),
          x2: 960 - padX,
          y2: y.toFixed(1),
          stroke: "#21262D",
          "stroke-width": "1",
          "stroke-dasharray": i === 0 ? "none" : "3 4"
        })
      );
    }

    const n = Math.max(scoped.length, 1);
    const step = plotW / n;
    const barW = Math.max(1.8, Math.min(20, step * 0.78));
    const groupRoot = svgEl("g", { id: "bar-columns" });

    for (let i = 0; i < scoped.length; i++) {
      const v = scoped[i];
      const count = v.inScope ? v.total : 0;
      const tier = classifyTier(count, thresholds);
      const h = count <= 0 ? 4 : Math.max(10, (count / maxCount) * plotH);
      const x = padX + i * step + (step - barW) / 2;
      const y = baseY - h;
      const palette = TIERS[tier];

      const g = svgEl("g", {
        class: "sky-prism" + (!v.inScope ? " is-dim" : "") + (state.selectedDate === v.date ? " is-selected" : ""),
        role: "button",
        tabindex: v.inScope && count > 0 ? "0" : "-1",
        "data-date": v.date,
        "aria-label": `${formatDateLabel(v.date, false)}: ${count} public contributions. Press Enter to inspect.`
      });

      g.appendChild(
        svgEl("rect", {
          x: x.toFixed(1),
          y: y.toFixed(1),
          width: barW.toFixed(1),
          height: h.toFixed(1),
          rx: Math.min(3, barW / 2).toFixed(1),
          fill: palette.top,
          stroke: palette.rim || "none",
          "stroke-width": palette.rim ? "0.7" : "0"
        })
      );
      bindInteractiveHandlers(g, v);
      groupRoot.appendChild(g);
    }
    els.svg.appendChild(groupRoot);
  }

  function wireControls() {
    els.monthSelect.addEventListener("change", () => {
      state.monthFilter = els.monthSelect.value;
      renderAll();
    });

    els.repoSelect.addEventListener("change", () => {
      state.repoFilter = els.repoSelect.value;
      renderAll();
    });

    els.resetBtn.addEventListener("click", () => {
      state.monthFilter = "all";
      state.repoFilter = "all";
      els.monthSelect.value = "all";
      els.repoSelect.value = "all";
      renderAll();
    });

    els.isoBtn.addEventListener("click", () => {
      state.viewMode = "isometric";
      els.isoBtn.classList.add("is-active");
      els.isoBtn.setAttribute("aria-pressed", "true");
      els.barBtn.classList.remove("is-active");
      els.barBtn.setAttribute("aria-pressed", "false");
      renderAll();
    });

    els.barBtn.addEventListener("click", () => {
      state.viewMode = "bar";
      els.barBtn.classList.add("is-active");
      els.barBtn.setAttribute("aria-pressed", "true");
      els.isoBtn.classList.remove("is-active");
      els.isoBtn.setAttribute("aria-pressed", "false");
      renderAll();
    });

    els.drawerClose.addEventListener("click", closeDayDrawer);
    els.backdrop.addEventListener("click", closeDayDrawer);
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") closeDayDrawer();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    wireControls();
    loadActivityData();
  });
})();
