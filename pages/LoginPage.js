// class LoginPage {
//   constructor(page) {
//     this.page = page;

//     this.username = '#username';
//     this.password = '#password';
//     this.loginButton = '#login';
//     this.dashboardText = 'Dashboard';
//   }

//   async navigate() {
//     await this.page.goto('https://example.com/login');
//   }

//   async login(username, password) {
//     await this.page.fill(this.username, username);
//     await this.page.fill(this.password, password);
//     await this.page.click(this.loginButton);
//   }

//   async isDashboardVisible() {
//     return await this.page.getByText(this.dashboardText).isVisible();
//   }
// }

// module.exports = { LoginPage };

import { expect } from '@playwright/test';

export class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator("xpath='//input[@name='email']'");
    this.passwordInput = page.locator("xpath='//input[@name='pass']'");
    this.loginButton = page.locator("xpath='//button[@name='login']'");
    this.errorMessage = page.locator("xpath='//div[text()='The password that you've entered is incorrect. ']'");
  }

  async goto() {
    await this.page.goto('https://web.facebook.com/');
  }

  async login(username, password) {
    await this.usernameInput.fill(adenuga);
    await this.passwordInput.fill(Hardayemmh);
    await this.loginButton.click();
  }

  async assertLoginFailed() {
    await expect(this.errorMessage).toBeVisible();
  }
}