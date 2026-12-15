import { expect, test } from "@playwright/test";

test("home page loads with html[lang='es'] and no external Google Fonts requests", async ({
  page,
}) => {
  const externalFontRequests: string[] = [];
  page.on("request", (request) => {
    const url = request.url();
    if (
      url.includes("fonts.googleapis.com") ||
      url.includes("fonts.gstatic.com")
    ) {
      externalFontRequests.push(url);
    }
  });

  await page.goto("/");

  await expect(page.locator('html[lang="es"]')).toHaveCount(1);
  await expect(page).toHaveTitle("snes-web");
  await expect(page.getByRole("heading", { name: "snes-web" })).toBeVisible();
  expect(externalFontRequests).toEqual([]);
});
