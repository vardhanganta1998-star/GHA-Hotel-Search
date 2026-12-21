function resultsLocators(page) {
  const cards = page.locator('.tid-card:visible');
  const brandLabel = brand => page.locator('label:visible').filter({
    has: page.getByText(brand, { exact: true }),
  });
  return {
    destination: page.locator('.tid-inputSearch:visible'),
    checkIn: page.locator('.tid-startingDate:visible'),
    checkOut: page.locator('.tid-endingDate:visible'),
    cards,
    cardsInCity: location => cards.filter({
      has: page.getByText(location, { exact: true }).filter({ visible: true }),
    }),
    brandLink: brand => page.getByRole('link', { name: brand, exact: true }).filter({ visible: true }),
    brandLabel,
    brandOption: brand => brandLabel(brand).getByText(brand, { exact: true }),
    brandCheckbox: brand => brandLabel(brand).locator('input'),
  };
}
module.exports = { resultsLocators };
