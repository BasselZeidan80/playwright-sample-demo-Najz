const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    this.nationalLoginText = page.getByText(
      'تسجيل الدخول عبر النفاذ الوطني'
    );
  }

  async verifyNationalLoginVisible() {
    await expect(this.nationalLoginText).toBeVisible();
  }
}

module.exports = LoginPage;
