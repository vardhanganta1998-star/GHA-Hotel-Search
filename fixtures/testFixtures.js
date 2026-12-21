const { test: base, expect } = require('@playwright/test');
const data = require('../test-data/testData');
const { nextMonthStay } = require('../utils/stay');

const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { RegistrationPage } = require('../pages/RegistrationPage');

const test = base.extend({
  home: async ({ page }, use) => use(new HomePage(page)),
  results: async ({ page }, use) => use(new SearchResultsPage(page)),
  form: async ({ page }, use) => use(new RegistrationPage(page)),
  registrationData: async ({}, use) => {
    await use(structuredClone(data.registration));
  },
  searchData: async ({}, use) => {
    await use({ ...structuredClone(data.search), stay: nextMonthStay(new Date()) });
  },
});
module.exports = { test, expect };
