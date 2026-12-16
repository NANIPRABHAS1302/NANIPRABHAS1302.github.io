import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const ROUTES = [
  "/",
  "/projects/tracerecover/",
  "/projects/urbanshield-ai/",
  "/projects/agentheal/",
  "/projects/superr-selector-s2/",
  "/projects/glucotwin-ai/",
  "/labs/tracerecover/",
  "/skyline/",
  "/research/air-2026-marl-traffic-control/",
  "/research/sacscj-2026-waste-classification/",
  "/writing/self-healing-llm-agents/",
  "/writing/spatial-risk-routing-h3-networkx/",
  "/writing/decentralized-marl-traffic-signal-control/",
  "/resume/",
  "/resume.html"
];

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 }
];

for (const vp of VIEWPORTS) {
  for (const route of ROUTES) {
    test(`WCAG 2.2 AA check (${vp.name}): ${route}`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(350);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();

      const blocking = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );
      expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    });
  }
}
