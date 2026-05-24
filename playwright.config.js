const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60000,

  reporter: [
    ['list'],
    ['allure-playwright']
  ],

  use: {
    headless: false,
    screenshot: 'off',
    trace: 'off',
    video: 'off'
  },
});
