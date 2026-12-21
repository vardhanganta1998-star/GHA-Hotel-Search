const { expect } = require('@playwright/test');
const { registrationLocators } = require('../locators/registrationLocators');

class RegistrationPage {
  constructor(page) {
    this.page = page;
    Object.assign(this, registrationLocators(page));
  }

  async selectDropdown(fieldName, value) {
    await this[fieldName].click();
    await this.option(value).click();
  }

  async fillNamesAndCity(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.city.fill(data.city);
  }

  async open() {
    await this.page.goto('/member/create_account', { waitUntil: 'domcontentloaded' });
    await expect(this.firstName).toBeEditable();
    await expect(this.stepOne).toBeVisible();
  }
}
module.exports = { RegistrationPage };
