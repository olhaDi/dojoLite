import { Locator, Page } from "@playwright/test";

// The app has no data-test attributes, so these use accessible labels and roles.
export class SignInPageLocators {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly errorAlert: Locator;

  constructor(page: Page) {
    this.emailInput = page.getByLabel("Email", { exact: true });
    this.passwordInput = page.getByLabel("Пароль", { exact: true });
    this.signInButton = page.locator("main").getByRole("button", { name: "Увійти", exact: true });
    this.errorAlert = page.locator("main").getByRole("alert");
  }
}
