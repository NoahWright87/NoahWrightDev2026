import { test, expect } from "@playwright/test";
import { COPY } from "../src/content/copy";

// Headings come from the copy file, so rewording a page never breaks this test.
const ROUTES = [
  { name: "home", path: "/", heading: COPY.home.greeting.text },
  { name: "projects", path: "/projects", heading: COPY.projects.heading.text },
  { name: "about", path: "/about", heading: COPY.about.heading.text },
  { name: "contact", path: "/contact", heading: COPY.contact.heading.text },
  { name: "history", path: "/history", heading: COPY.history.heading.text },
];

for (const route of ROUTES) {
  test.describe(route.name, () => {
    test("full page screenshot", async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.ok()).toBeTruthy();
      // Wait for load, then give the ClientWrapper dynamic import time to hydrate.
      await page.waitForLoadState("load");
      await page.waitForTimeout(800);
      await expect(page.getByRole("heading", { name: route.heading })).toBeVisible();
      await expect(page).toHaveScreenshot(`${route.name}.png`, {
        fullPage: true,
        // Allow a small pixel tolerance for sub-pixel font rendering differences.
        maxDiffPixelRatio: 0.02,
      });
    });

    test("no console errors", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.on("pageerror", (err) => errors.push(err.message));
      const response = await page.goto(route.path);
      expect(response?.ok()).toBeTruthy();
      await page.waitForLoadState("load");
      await page.waitForTimeout(800);
      await expect(page.getByRole("heading", { name: route.heading })).toBeVisible();
      expect(errors).toHaveLength(0);
    });
  });
}
