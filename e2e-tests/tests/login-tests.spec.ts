import { test } from "@playwright/test";
import { USERS } from "../data/users";
import { DashboardPage } from "../pages/DashboardPage";
import { SignInPage } from "../pages/SignInPage";

test.describe("User authorization", () => {
  test("student signs in and signs out", async ({ page }) => {
    const signInPage = new SignInPage(page);
    const dashboardPage = new DashboardPage(page);

    await signInPage.open();
    await signInPage.signIn(USERS.student.email, USERS.student.password);
    await dashboardPage.expectOpenedFor(USERS.student.name);

    await dashboardPage.signOut();
    await signInPage.expectOpened();

    await dashboardPage.open();
    await signInPage.expectOpened();
  });

  test("wrong password shows an error", async ({ page }) => {
    const signInPage = new SignInPage(page);

    await signInPage.open();
    await signInPage.signIn(USERS.student.email, "Wrong-password-1!");
    await signInPage.expectError("Неправильний email або пароль");
    await signInPage.expectOpened();
  });
});
