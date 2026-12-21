const { resultsLocators } = require('../locators/resultsLocators');

class SearchResultsPage {
  constructor(page) {
    this.page = page;
    Object.assign(this, resultsLocators(page));
  }

  async selectBrand(brand) {
    await this.brandOption(brand).click();
  }

  async cardSummary(location, brand) {
    const inCity = this.cardsInCity(location);
    const link = this.brandLink(brand);
    const [total, cityCount, matching, other] = await Promise.all([
      this.cards.count(),
      inCity.count(),
      inCity.filter({ has: link }).count(),
      inCity.filter({ hasNot: link }).count(),
    ]);
    return { total, cityCount, matching, other };
  }
}

module.exports = { SearchResultsPage };
