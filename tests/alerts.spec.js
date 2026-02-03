import { test, expect } from "@playwright/test";

test("alert handling", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Alerts.html");

  // --- 1. Simple Alert ---
  page.once("dialog", async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });
  await page.locator('//button[@onclick="alertbox()"]').click();

  // --- 2. Confirm Alert ---
  await page.locator('//a[@href="#CancelTab"]').click();

  page.once("dialog", async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.dismiss();
  });
  await page.locator('//button[@onclick="confirmbox()"]').click();

  // --- 3. Prompt Alert ---
  await page.locator('//a[@href="#Textbox"]').click();

  page.once("dialog", async (dialog) => {
    console.log("Default input value:", dialog.defaultValue());
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept("Playwright User");
  });
  await page.locator('//button[@onclick="promptbox()"]').click();

  // --- Assertion ---
  // const resultText = page.locator('//p[@id="demo1"]');
  // await expect(resultText).toContainText("Playwright User");
  // console.log("Extracted Text:", await resultText.textContent());

  const resultText = await page.locator('//p[@id="demo1"]').textContent();
  expect(resultText).toContain("Playwright User");
  console.log("Extracted Text:", resultText);
});
