import { expect } from "@playwright/test";

export class Logout {
  constructor(page) {
    this.page = page;
    this.text = page.locator('//p[contains(@class, "has-text-align-center")]');
    this.logoutButton = page.locator('//a[text()="Log out"]');
  }

  async textAssert(textValue) {
    await expect(this.text).toContainText(textValue);
  }

  async logout() {
    await this.logoutButton.click();
  }
}
