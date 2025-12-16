// const { Given, When, Then } = require('@cucumber/cucumber');
// const { expect } = require('@playwright/test');
// const { LoginPage } = require('../login.page');

// Given('user is on the login page', async function () {
//   this.loginPage = new LoginPage(this.page);
//   await this.loginPage.navigate();
// });



// When('user enters valid username and password', async() => {
//   await this.loginPage.login('testuser', 'password123');
// });

// Then('user should see the dashboard', async function () {
//   const result = await this.loginPage.isDashboardVisible();
//   expect(result).toBeTruthy();
// });

import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login Tests',  async() => {

  test('User logs in successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Steps
    await loginPage.goto();
    await loginPage.login('validUser', 'validPassword');

    // Assertion
    // await expect(page).toHaveURL(/dashboard/);
  });

  test('User sees error with invalid credentials', async ({ page }) => {
     const loginPage = new LoginPage(page);

    // Steps
   await loginPage.goto();
     await loginPage.login('invalidUser', 'wrongPassword');

     // Assertion
    //  await loginPage.assertLoginFailed();
   });

});