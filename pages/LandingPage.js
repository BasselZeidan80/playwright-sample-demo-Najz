class LandingPage {
  constructor(page) {
    this.page = page;

    this.individualCard = page.locator('div')
      .filter({ hasText: 'أفــــــــــراد' })
      .first();

    this.loginButton = page.locator('#rf_home_intro_individualsLoginBtn');
  }

  async navigate() {
    await this.page.goto(
      'https://www.najiz.sa/applications/landing'
    );
  }

  async hoverOnIndividualsCard() {
    await this.individualCard.hover();
  }

  async clickLogin() {
    await this.loginButton.click();
  }
}

module.exports = LandingPage;
