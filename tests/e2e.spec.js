import { test, expect } from "@playwright/test";

test.describe("Portfolio E2E Verification", () => {
  test("home page loads, toggles theme, filters projects, opens modal & command palette", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.locator("#hero-name")).toContainText("Nani");
    await expect(page.locator("#oneui-weather-card")).toBeVisible();
    await expect(page.locator("#gh-sidebar")).toBeVisible();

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

    expect(errors).toEqual([]);
  });

  test("case studies, medical disclaimers, TraceRecover lab, research & ATS resume render", async ({ page }) => {
    await page.goto("/projects/glucotwin-ai/");
    await expect(page.locator(".medical-disclaimer")).toContainText("not a certified medical device");

    await page.goto("/projects/medical-equipment-predictor/");
    await expect(page.locator(".medical-disclaimer")).toContainText("not a certified medical device");

    await page.goto("/labs/tracerecover/");
    await expect(page.locator("#lab-stage-title")).toBeVisible();

    await page.goto("/research/air-2026-marl-traffic-control/");
    await expect(page.locator("h1")).toContainText("Multi-Agent Reinforcement Learning");

    await page.goto("/resume/");
    await expect(page.locator("h1")).toContainText("Pyadhindi Lakshmi Narasimha Reddy");
  });
});
