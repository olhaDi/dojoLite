import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { DashboardPageLocators } from "./DashboardPageLocators";

export class DashboardPage extends BasePage {
  url = "/dashboard";

  private readonly locators: DashboardPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new DashboardPageLocators(page);
  }

  async signOut(): Promise<void> {
    await this.locators.signOutButton.click();
  }

  async expectOpenedFor(userName: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/dashboard$/);
    await expect(this.locators.heading).toBeVisible();
    await expect(this.locators.userName).toHaveText(userName);
  }

  async expectHeaderShows(userName: string): Promise<void> {
    await expect(this.locators.userName).toHaveText(userName);
    await expect(this.locators.signOutButton).toBeVisible();
  }

  async expectHeaderHidden(): Promise<void> {
    await expect(this.locators.userName).toBeHidden();
    await expect(this.locators.signOutButton).toBeHidden();
  }

  async expectHeadingHidden(): Promise<void> {
    await expect(this.locators.heading).toBeHidden();
  }
}
