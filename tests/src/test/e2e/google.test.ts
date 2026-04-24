import { expect, test } from "@playwright/test";

test("opens Google", async ({ page }) => {
  await page.goto("https://www.google.com/");
  await expect(page).toHaveTitle(/Google/);
});
