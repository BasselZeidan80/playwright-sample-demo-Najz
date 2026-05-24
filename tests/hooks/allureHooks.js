const { test } = require('@playwright/test');
const { allure } = require('allure-playwright');

test.afterEach(async ({ page }, testInfo) => {

  const screenshot = await page.screenshot();

  await allure.attachment(
    `Screenshot-${testInfo.status}`,
    screenshot,
    'image/png'
  );
});