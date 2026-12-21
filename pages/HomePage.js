const { expect } = require('@playwright/test');
const { homeLocators } = require('../locators/homeLocators');

class HomePage {
  constructor(page) {
    this.page = page;
    Object.assign(this, homeLocators(page));
  }

  async open() {
    const response = await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    expect(response.status(), 'Stop on unsuccessful homepage response').toBe(200);
    await expect(this.destination).toBeEditable();
    await expect(this.checkIn).toHaveValue(/^\d{1,2} [A-Za-z]{3} \d{4}$/);
  }

  async search(city, stay) {
    await this.destination.fill(city);
    await expect(this.suggestions).toContainText(/cities/i);
    // City matches precede popular destinations.
    await this.citySuggestion(city).click();
    await this.checkIn.click();
    await this.nextMonth.click();
    await expect(this.currentMonth).toContainText(stay.month);
    await this.day(stay.arrivalDay).click();
    await this.day(stay.departureDay).click();
    await expect(this.checkIn).toHaveValue(stay.arrival);
    await expect(this.checkOut).toHaveValue(stay.departure);
    await this.searchButton.click();
  }
}
module.exports = { HomePage };
