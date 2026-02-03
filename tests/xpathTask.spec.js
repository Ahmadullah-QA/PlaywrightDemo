import { test, expect } from "@playwright/test";

test("dynamic xpath handling", async ({ browser }) => {
  const context = await browser.newContext();
  const mainPage = await context.newPage();

  await mainPage.goto("https://www.flipkart.com/");
  await mainPage.locator('//input[@type="text"]').fill("iPhone 17");
  await mainPage.locator('//button[@type="submit"]').click();
  await mainPage.pause();

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    mainPage.click(
      '//a[text()="Home"]//ancestor::div[@id="container"]//following-sibling::div[@class="lvJbLV col-12-12"]//descendant::div[@data-id="MOBHFN6YGCTS2WGA"]',
    ),
  ]);

  await newPage.waitForLoadState();
  const title = await newPage.title();
  console.log("New page title:", title);
  expect(title).toContain("17 Pro Max");
});
