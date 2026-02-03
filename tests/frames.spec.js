import { test, expect } from "@playwright/test";

test("frames handling", async ({ page }) => {
  await page.goto("https://demo.automationtesting.in/Frames.html");

  // --- Single Frame Test ---
  const frame = page.frameLocator('//iframe[@id="singleframe"]');
  const inputInSingle = frame.locator('//input[@type="text"]');

  await inputInSingle.fill("Single Frame Test");
  await page.waitForTimeout(1000);

  // -- Assertion --
  expect(await inputInSingle.inputValue()).toBe("Single Frame Test");
  console.log("Single frame input value:", await inputInSingle.inputValue());

  // --- Nested Frames Test ---
  await page.click('//a[@href="#Multiple"]');

  // Locating the outer frame, then the inner frame within it
  const outerFrame = page.frameLocator('//iframe[@src="MultipleFrames.html"]');
  const innerFrame = outerFrame.frameLocator(
    '//iframe[@src="SingleFrame.html"]',
  );
  const inputInNested = innerFrame.locator('//input[@type="text"]');

  await inputInNested.fill("Nested Frame Test");
  await page.waitForTimeout(1000);

  // -- Assertion --
  expect(await inputInNested.inputValue()).toBe("Nested Frame Test");
  console.log("Nested frame input value:", await inputInNested.inputValue());
});
