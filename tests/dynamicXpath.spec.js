import { test, expect } from "@playwright/test";

test("dynamic xpath handling", async ({ browser }) => {
  const context = await browser.newContext();
  const mainPage = await context.newPage();

  await mainPage.goto("https://www.amazon.in/");
  await mainPage.locator('//input[@id="twotabsearchtextbox"]').fill("iPhone");
  await mainPage.locator('//input[@id="nav-search-submit-button"]').click();
  await mainPage.pause();

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    // mainPage.click('//h2[contains(@aria-label,"Sponsored Ad - iPhone 17 Pro 256 GB")]'),
    mainPage.click(
      '//h2[text()="Results"]//ancestor::div[@data-cel-widget="search_result_1"]//following-sibling::div[@data-asin="B0FQFYYPZF"]//descendant::h2',
    ),
  ]);

  await newPage.waitForLoadState();
  const title = await newPage.title();
  console.log("New page title:", title);
  expect(title).toContain("iPhone 17 Pro 256 GB");
});
