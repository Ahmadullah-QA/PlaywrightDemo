import { test, expect } from "@playwright/test";

test("Amazon iPhone - Multi-Window Handling", async ({ browser }) => {
  // 1. Setup: Create an isolated browser context and page
  const context = await browser.newContext();
  const mainPage = await context.newPage();

  // 2. Execution: Navigate and Search
  await mainPage.goto("https://www.amazon.in/");

  // Use getByPlaceholder for a more resilient locator than XPath
  const searchBox = mainPage.getByPlaceholder("Search Amazon.in");
  await searchBox.fill("iPhone 17 Pro");
  await searchBox.press("Enter");

  // 3. Multi-Window Logic: Handle the tab opening
  // We use .first() to resolve the "strict mode violation" (5 matches found)
  const productLocator = mainPage
    .getByRole("heading", {
      name: /iPhone 17 Pro 256 GB/i,
    })
    .first();

  const [newPage] = await Promise.all([
    context.waitForEvent("page"), // Listener for the new tab
    productLocator.click(), // Action that triggers the new tab
  ]);

  // 4. Validation: Switch focus to the new tab
  await newPage.waitForLoadState();

  // Verify the new tab title contains the expected product name
  await expect(newPage).toHaveTitle(/iPhone 17 Pro 256 GB/i);

  const finalTitle = await newPage.title();
  console.log("Successfully navigated to:", finalTitle);

  // 5. Cleanup: Close the context to free up resources
  await context.close();
});