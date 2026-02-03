import { test } from "@playwright/test";
import { Login } from "../pages/login";
import { Logout } from "../pages/logout";

test("functionality test", async ({ page }) => {
  // Initialize Page Objects
  const loginPage = new Login(page);
  const logoutPage = new Logout(page);

  // Step 1: Login Flow
  await loginPage.goto();
  await loginPage.login("student", "Password123");
  await loginPage.submit();

  // Step 2: Verification
  await logoutPage.textAssert(
    "Congratulations student. You successfully logged in!",
  );

  // Step 3: Logout Flow
  await logoutPage.logout();
});
