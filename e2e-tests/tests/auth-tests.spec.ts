// spec: specs/auth.plan.md
// seed: e2e-tests/tests/seed.spec.ts
import { test } from "@playwright/test";
import { USERS } from "../data/users";
import { DashboardPage } from "../pages/DashboardPage";
import { SignInPage } from "../pages/SignInPage";

const WRONG_PASSWORD = "Wrong-password-1!";

test.describe("User Authorization", () => {
  let signInPage: SignInPage;
  let dashboardPage: DashboardPage;

  test.beforeEach(async ({ page }) => {
    signInPage = new SignInPage(page);
    dashboardPage = new DashboardPage(page);
    await signInPage.open();
  });

  test(
    "AUTH-001 Student signs in with valid credentials",
    { tag: ["@auth", "@smoke", "@student"] },
    async () => {
      await test.step('1. Type the USERS.student email into the "Email" field', async () => {
        await signInPage.fillEmail(USERS.student.email);
        await signInPage.expectEmailFilled(USERS.student.email);
      });

      await test.step('2. Type the USERS.student password into the "Пароль" field', async () => {
        await signInPage.fillPassword(USERS.student.password);
        await signInPage.expectPasswordFilled(USERS.student.password);
      });

      await test.step('3. Click the "Увійти" button', async () => {
        await signInPage.submit();
        await dashboardPage.expectOpenedFor(USERS.student.name);
        await dashboardPage.expectHeaderShows(USERS.student.name);
      });
    },
  );

  test("AUTH-002 Student signs out", { tag: ["@auth", "@smoke", "@student"] }, async () => {
    await test.step('1. Sign in as USERS.student (fill "Email" and "Пароль", click "Увійти")', async () => {
      await signInPage.signIn(USERS.student.email, USERS.student.password);
      await dashboardPage.expectOpenedFor(USERS.student.name);
    });

    await test.step('2. Click the "Вийти" button in the header', async () => {
      await dashboardPage.signOut();
      await signInPage.expectOpened();
    });

    await test.step("3. Navigate directly to /dashboard", async () => {
      await dashboardPage.open();
      await signInPage.expectOpened();
      await dashboardPage.expectHeadingHidden();
    });
  });

  test(
    "AUTH-003 Sign in with wrong password shows error",
    { tag: ["@auth", "@regression", "@student"] },
    async () => {
      await test.step('1. Type the USERS.student email into the "Email" field', async () => {
        await signInPage.fillEmail(USERS.student.email);
        await signInPage.expectEmailFilled(USERS.student.email);
      });

      await test.step('2. Type an incorrect password into the "Пароль" field', async () => {
        await signInPage.fillPassword(WRONG_PASSWORD);
        await signInPage.expectPasswordFilled(WRONG_PASSWORD);
      });

      await test.step('3. Click the "Увійти" button', async () => {
        await signInPage.submit();
        await signInPage.expectError("Неправильний email або пароль");
        await signInPage.expectOpened();
        await dashboardPage.expectHeaderHidden();
      });
    },
  );
});
