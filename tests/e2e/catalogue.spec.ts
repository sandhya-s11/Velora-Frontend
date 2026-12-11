import { expect, test } from "@playwright/test";

test("real catalogue search, filters, price sorting, images, and details work", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") pageErrors.push(message.text());
  });
  await page.goto("/explore");

  const cards = page.locator(".product-card:not(.product-card--loading)");
  await expect(cards).toHaveCount(30, { timeout: 15_000 });

  const firstProductName = await cards.first().locator("h3").innerText();
  const firstImage = cards.first().locator("img");
  await firstImage.scrollIntoViewIfNeeded();
  await expect.poll(() => firstImage.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect(cards.locator("img")).toHaveCount(30);
  for (let index = 0; index < await cards.count(); index += 1) {
    const image = cards.nth(index).locator("img");
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
    expect(await image.getAttribute("src")).toMatch(/^\/images\/cutouts\/KOT\d{3}\.png$/);
  }

  const search = page.getByRole("searchbox", { name: "Search by product name" });
  await search.fill(firstProductName);
  await expect(cards).toHaveCount(1);
  await expect(cards.first().getByRole("heading", { name: firstProductName })).toBeVisible();
  await search.clear();
  await expect(cards).toHaveCount(30);

  const category = page.getByLabel("Category");
  await category.selectOption({ index: 1 });
  const filteredCount = await cards.count();
  expect(filteredCount).toBeGreaterThan(0);
  expect(filteredCount).toBeLessThan(30);

  await page.getByRole("button", { name: "Clear filters" }).last().click();
  await expect(cards).toHaveCount(30);
  await page.getByLabel("Sort by listed price").selectOption("price-ascending");
  const prices = await cards.locator(".product-card__price").allInnerTexts();
  const numericPrices = prices.map((text) => Number(text.replace(/[^\d]/g, "")));
  expect(numericPrices).toEqual([...numericPrices].sort((left, right) => left - right));

  await cards.first().getByRole("button", { name: "View product details" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("Product information")).toBeVisible();
  await expect(dialog.getByText("Material as listed")).toBeVisible();
  await dialog.getByRole("button", { name: "Close dialog" }).click();
  await expect(dialog).toBeHidden();
  expect(pageErrors).toEqual([]);
});

test("broken product images use a branded fallback in cards and product details", async ({ page }) => {
  const pageErrors: string[] = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  await page.route("**/images/cutouts/KOT001.png", (route) => route.fulfill({ status: 404, body: "" }));
  await page.goto("/explore");

  const productName = "Handcrafted Coconut Shell Soap Holder with Drain";
  const card = page.locator(".product-card").filter({ hasText: productName });
  await expect(card.getByRole("img", { name: `Product image unavailable for ${productName}` })).toBeVisible();
  await card.getByRole("button", { name: "View product details" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img", { name: `Product image unavailable for ${productName}` })).toBeVisible();
  expect(pageErrors).toEqual([]);
});
