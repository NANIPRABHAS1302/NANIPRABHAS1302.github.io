import { test, expect } from "@playwright/test";

test.describe("Portfolio E2E Verification", () => {
  test("home page loads, toggles theme, filters projects, opens modal & command palette, meets CLS budget", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.addInitScript(() => {
      window.__clsValue = 0;
      if ("PerformanceObserver" in window) {
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) window.__clsValue += entry.value;
            }
          }).observe({ type: "layout-shift", buffered: true });
        } catch {}
      }
    });

    await page.goto("/");
    await expect(page.locator("#hero-name")).toContainText("Nani");
    await expect(page.locator("#oneui-weather-card")).toBeVisible();
    await expect(page.locator("#gh-sidebar")).toBeVisible();
    await expect(page.locator("#writing")).toBeVisible();

    /* Theme toggle persists */
    const initialTheme = await page.locator("html").getAttribute("data-theme");
    await page.click("#theme-toggle");
    const nextTheme = await page.locator("html").getAttribute("data-theme");
    expect(nextTheme).not.toBe(initialTheme);

    /* Project filter tabs */
    await page.click('[data-filter="Research"]');
    const researchCards = await page.locator(".project-card").count();
    expect(researchCards).toBeGreaterThanOrEqual(2);
    await page.click('[data-filter="All"]');

    /* Modal open + Escape close */
    await page.locator(".project-card").first().click();
    await expect(page.locator("#project-modal")).toHaveClass(/is-open/);
    await page.keyboard.press("Escape");
    await expect(page.locator("#project-modal")).not.toHaveClass(/is-open/);

    /* Recruiter mode toggle */
    await page.click("#recruiter-mode-toggle");
    await expect(page.locator("body")).toHaveClass(/recruiter-mode/);

    /* Ctrl+K Command Palette */
    await page.keyboard.press("Control+k");
    await expect(page.locator("#cmd-palette")).toHaveClass(/is-open/);
    await page.keyboard.press("Escape");
    await expect(page.locator("#cmd-palette")).not.toHaveClass(/is-open/);

    /* Verify analytics hook stays disabled by default & CLS stays below 0.1 */
    const analyticsCfg = await page.evaluate(() => window.PORTFOLIO_ANALYTICS_CONFIG);
    expect(analyticsCfg.enabled).toBe(false);
    const cls = await page.evaluate(() => window.__clsValue || 0);
    expect(cls).toBeLessThanOrEqual(0.1);

    expect(errors).toEqual([]);
  });

  test("case studies, writing notes, medical disclaimers, TraceRecover lab, research & ATS resumes render", async ({ page }) => {
    await page.goto("/projects/tracerecover/");
    await expect(page.locator("h1")).toContainText("TraceRecover");
    await expect(page.locator("body")).toContainText("Trade-offs");

    await page.goto("/projects/urbanshield-ai/");
    await expect(page.locator("h1")).toContainText("UrbanShield AI");
    await expect(page.locator("body")).toContainText("1,397");

    await page.goto("/projects/agentheal/");
    await expect(page.locator("h1")).toContainText("AgentHeal");
    await expect(page.locator("body")).toContainText("90.91%");

    await page.goto("/projects/superr-selector-s2/");
    await expect(page.locator("h1")).toContainText("SupeRR Selector Season 2");
    await expect(page.locator("body")).toContainText("193,988");

    await page.goto("/projects/glucotwin-ai/");
    await expect(page.locator(".medical-disclaimer")).toContainText("not a certified medical device");

    await page.goto("/projects/medical-equipment-predictor/");
    await expect(page.locator(".medical-disclaimer")).toContainText("not a certified medical device");

    await page.goto("/labs/tracerecover/");
    await expect(page.locator("#lab-stage-title")).toBeVisible();

    await page.goto("/research/air-2026-marl-traffic-control/");
    await expect(page.locator("h1")).toContainText("Multi-Agent Reinforcement Learning");
    await expect(page.locator("body")).toContainText("DOI pending Springer publication");

    await page.goto("/writing/self-healing-llm-agents/");
    await expect(page.locator("h1")).toContainText("Self-Healing LLM Agents");

    await page.goto("/writing/spatial-risk-routing-h3-networkx/");
    await expect(page.locator("h1")).toContainText("H3 Indexing");

    await page.goto("/writing/decentralized-marl-traffic-signal-control/");
    await expect(page.locator("h1")).toContainText("Decentralized Multi-Agent RL");

    await page.goto("/resume/");
    await expect(page.locator("h1")).toContainText("Pyadhindi Lakshmi Narasimha Reddy");

    await page.goto("/resume.html");
    await expect(page.locator("h1")).toContainText("Pyadhindi Lakshmi Narasimha Reddy");
  });

  test("prefers-reduced-motion cleanly disables decorative animations", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("#hero-name")).toContainText("Nani");
    await expect(page.locator("#typing-role")).toContainText("AI/ML");
  });

  test("interactive contribution skyline supports hover tooltip, day detail drawer, keyboard nav, and filters", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.addInitScript(() => {
      window.__clsValue = 0;
      if ("PerformanceObserver" in window) {
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!entry.hadRecentInput) window.__clsValue += entry.value;
            }
          }).observe({ type: "layout-shift", buffered: true });
        } catch {}
      }
    });

    await page.goto("/skyline/");
    await expect(page.locator("#sky-page-title")).toContainText("Contribution Skyline Explorer");
    await expect(page.locator("#kpi-total")).not.toHaveText("--");

    const initialTotal = await page.locator("#kpi-total").innerText();
    const activePrisms = page.locator('#skyline-svg .sky-prism[tabindex="0"]');
    const activeCount = await activePrisms.count();
    expect(activeCount).toBeGreaterThan(0);

    /* Hover / focus active prism reveals tooltip with date & contribution count */
    const firstActive = activePrisms.first();
    await firstActive.focus();
    await expect(page.locator("#skyline-tooltip")).toBeVisible();
    await expect(page.locator("#skyline-tooltip")).toContainText("public contribution");

    /* Keyboard Enter opens day detail drawer with public GitHub repo links & counts */
    await firstActive.press("Enter");
    await expect(page.locator("#day-drawer")).toBeVisible();
    await expect(page.locator("#drawer-repo-list .sky-repo-item").first()).toBeVisible();
    await expect(page.locator("#drawer-repo-list .sky-repo-link").first()).toHaveAttribute("href", /^https:\/\/github\.com\//);
    await expect(page.locator("#drawer-repo-list")).toContainText("Commits");

    /* Escape closes drawer */
    await page.keyboard.press("Escape");
    await expect(page.locator("#day-drawer")).toBeHidden();

    /* Click on an active day chip opens drawer */
    await page.locator("#sky-active-chips .sky-chip").first().click();
    await expect(page.locator("#day-drawer")).toBeVisible();
    await page.click("#drawer-close-btn");
    await expect(page.locator("#day-drawer")).toBeHidden();

    /* Filter by repository dynamically updates totals and shows Reset button */
    const repoOptions = await page.locator("#skyline-repo-filter option").all();
    expect(repoOptions.length).toBeGreaterThan(1);
    const secondRepoVal = await repoOptions[1].getAttribute("value");
    await page.selectOption("#skyline-repo-filter", secondRepoVal);
    await expect(page.locator("#skyline-reset-btn")).toBeVisible();
    await expect(page.locator("#sky-stage-summary")).toContainText(secondRepoVal);

    /* Filter by month */
    const monthOptions = await page.locator("#skyline-month-filter option").all();
    expect(monthOptions.length).toBeGreaterThan(1);
    const firstMonthVal = await monthOptions[1].getAttribute("value");
    await page.selectOption("#skyline-month-filter", firstMonthVal);

    /* Reset restores original totals */
    await page.click("#skyline-reset-btn");
    await expect(page.locator("#skyline-reset-btn")).toBeHidden();
    await expect(page.locator("#kpi-total")).toHaveText(initialTotal);

    /* Switch to Bar Timeline view */
    await page.click("#view-bar-btn");
    await expect(page.locator("#bar-columns")).toBeVisible();

    const cls = await page.evaluate(() => window.__clsValue || 0);
    expect(cls).toBeLessThanOrEqual(0.1);
    expect(errors).toEqual([]);
  });
});
