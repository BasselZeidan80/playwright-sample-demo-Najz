require('./hooks/allureHooks');

const { test } = require('@playwright/test');
const { allure } = require('allure-playwright');

const LandingPage = require('../pages/LandingPage');
const LoginPage = require('../pages/LoginPage');

test.describe('Najiz Login', () => {

  test('Hover on أفراد card and login', async ({ page }) => {

    const landingPage = new LandingPage(page);
    const loginPage = new LoginPage(page);

    await allure.description(
      'Verify user can hover on أفراد card and navigate to login successfully'
    );

    await test.step('Navigate to Najiz landing page', async () => {
      await landingPage.navigate();
    });

    await test.step('Hover on أفراد card', async () => {
      await landingPage.hoverOnIndividualsCard();
    });

    await test.step('Click تسجيل الدخول', async () => {
      await landingPage.clickLogin();
    });

    await test.step('Verify login screen', async () => {
      await loginPage.verifyNationalLoginVisible();
    });
  });

});