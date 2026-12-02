import { expect, test } from "@playwright/test";

test("a note is written and still there after a reload", async ({ page }) => {
  // The end-to-end tests run in parallel and share one database: each one writes a mark
  // of its own, and never counts rows it did not write.
  const mark = `note e2e ${crypto.randomUUID()}`;

  await page.goto("/");
  await page.getByLabel("Note").fill(mark);
  await page.getByRole("button", { name: "Ajouter" }).click();
  await expect(page.getByText(mark)).toBeVisible();

  await page.reload();
  await expect(page.getByText(mark)).toBeVisible();
});
