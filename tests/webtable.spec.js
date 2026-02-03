import { test, expect } from "@playwright/test";

test("web table handling", async ({ page }) => {
  await page.goto("https://qavbox.github.io/demo/webtable/");

  // 1. Row Count
  const rowCount = await page
    .locator('//table[@id="table02"]/tbody/tr')
    .count();
  console.log(`Rows: ${rowCount}`);
  expect(rowCount).toBe(55);

  // 2. Column Count
  const colCount = await page
    .locator('//table[@id="table02"]/thead/tr/th')
    .count();
  console.log(`Columns: ${colCount}`);
  expect(colCount).toBe(6);

  // 3. Get all values from the 4th row
  const fourthRowValues = await page
    .locator('//table[@id="table02"]/tbody/tr[4]/td')
    .allTextContents();
  console.log("Fourth Row Data:", fourthRowValues);
  expect(fourthRowValues).toEqual([
    "Cedric Kelly",
    "Senior Javascript Developer",
    "Edinburgh",
    "22",
    "2012/03/29",
    "$433,060",
  ]);

  // 4. Get all values from the "Position" column
  const positionCol = await page
    .locator('//table[@id="table02"]/tbody/tr/td[2]')
    .allTextContents();
  console.log("Positions:", positionCol);
  expect(positionCol).toContain("Software Engineer");

  // 5. Find exact value: Get "Office" for the user "Frost"
  const frostOffice = await page
    .locator('//tr[td[contains(text(),"Frost")]]/td[3]')
    .innerText();
  console.log(`Frost's Office: ${frostOffice}`);
  expect(frostOffice).toBe("Edinburgh");
});
