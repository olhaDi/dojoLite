import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { SignInPageLocators } from "./SignInPageLocators";

export class SignInPage extends BasePage {
  url = "/sign-in";

  private readonly locators: SignInPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new SignInPageLocators(page);
  }

  async signIn(email: string, password: string): Promise<void> {
    await this.locators.emailInput.fill(email);
    await this.locators.passwordInput.fill(password);
    await this.locators.signInButton.click();
  }

  async fillEmail(email: string): Promise<void> {
    await this.locators.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.locators.passwordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.locators.signInButton.click();
  }

  async expectEmailFilled(email: string): Promise<void> {
    await expect(this.locators.emailInput).toHaveValue(email);
  }

  async expectPasswordFilled(password: string): Promise<void> {
    await expect(this.locators.passwordInput).toHaveValue(password);
    await expect(this.locators.passwordInput).toHaveAttribute("type", "password");
  }

  async expectOpened(): Promise<void> {
    await expect(this.page).toHaveURL(/\/sign-in$/);
    await expect(this.locators.signInButton).toBeVisible();
  }

  async expectError(message: string): Promise<void> {
    await expect(this.locators.errorAlert).toHaveText(message);
  }
}
