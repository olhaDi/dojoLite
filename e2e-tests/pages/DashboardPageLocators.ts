import { Locator, Page } from "@playwright/test";

// The app has no data-test attributes, so these use accessible roles and the header class.
export class DashboardPageLocators {
  readonly heading: Locator;
  readonly userName: Locator;
  readonly signOutButton: Locator;

  constructor(page: Page) {
    this.heading = page.getByRole("heading", { name: "Моє навчання", level: 1 });
    this.userName = page.locator("header .username");
    this.signOutButton = page.locator("header").getByRole("button", { name: "Вийти", exact: true });
  }
}
