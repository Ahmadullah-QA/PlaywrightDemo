import { test, expect } from "@playwright/test";

test("static dropdown", async ({ page }) => {
  await page.goto("https://letcode.in/dropdowns");

  //-- Single Select Dropdown ---
  const dropdown = page.locator('//select[@id="fruits"]');
  await dropdown.selectOption({ label: "Mango" });
  const getText = await dropdown.locator("option:checked").textContent();
  console.log("Selected option is : " + getText);

  await dropdown.selectOption("2");
  const getText1 = await dropdown.locator("option:checked").textContent();
  console.log("Selected option is : " + getText1);

  await dropdown.selectOption({ index: 4 });
  const getText2 = await dropdown.locator("option:checked").textContent();
  console.log("Selected option is : " + getText2);

  //-- Multi Select Dropdown ---
  const hero = page.locator('//select[@id="superheros"]');
  await hero.selectOption([{ label: "Batman" }, { label: "Iron Man" }]);
  const selectedOptions = await hero
    .locator("option:checked")
    .allTextContents();
  console.log("Selected options are : " + selectedOptions);

  await hero.selectOption([{ index: 2 }, { index: 12 }]);
  const selectedOptions1 = await hero
    .locator("option:checked")
    .allTextContents();
  console.log("Selected options are : " + selectedOptions1);

  await hero.selectOption([{ value: "bp" }, { value: "gr" }, { value: "th" }]);
  const selectedOptions2 = await hero
    .locator("option:checked")
    .allTextContents();
  console.log("Selected options are : " + selectedOptions2);

  // Combined Selection
  await hero.selectOption([
    { label: "Spider-Man" },
    { value: "dd" },
    { index: 26 },
  ]);
  const selectedOptions3 = await hero
    .locator("option:checked")
    .allTextContents();
  console.log("Selected options are : " + selectedOptions3);
});
