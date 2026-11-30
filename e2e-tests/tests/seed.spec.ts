import { expect, test } from "@playwright/test";

test.describe("Seed", () => {
  test("seed", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page).toHaveURL(/\/sign-in$/);
  });
});
