const { test, expect } = require('../fixtures/testFixtures');

test.describe('Hotel Search', () => {
  test('Calendar marks the previous month and past dates as disabled', async ({ home }) => {
    await home.open();
    await home.checkIn.click();
    const today = await home.page.evaluate(() => new Date().getDate());
    await expect(home.previousMonth).toHaveClass(/(?:^|\s)-disabled(?:\s|$)/);
    // On the first, yesterday belongs to the disabled previous month.
    if (today > 1) {
      await expect(home.day(today - 1)).toHaveClass(/(?:^|\s)-disabled(?:\s|$)/);
    }
  });

  test('Dubai search preserves the stay and filters hotels by brand', async ({
    page, home, results, searchData,
  }) => {
    const { city, location, brand, stay } = searchData;

    await test.step('Search for a three-night stay in Dubai next month', async () => {
      await home.open();
      await home.search(city, stay);
      await expect(page).toHaveURL(/\/search\/hotels(?:[/?#]|$)/);
      await expect(results.destination).toHaveValue(city);
      await expect(results.checkIn).toHaveValue(stay.arrival);
      await expect(results.checkOut).toHaveValue(stay.departure);
      await expect(results.brandOption(brand)).toBeVisible();
      await expect.poll(async () => {
        const { total, cityCount, other } = await results.cardSummary(location, brand);
        return { allInDubai: total > 0 && cityCount === total, hasOtherBrand: other > 0 };
      }, {
        message: 'Expect Dubai inventory including at least one other brand',
      }).toMatchObject({ allInDubai: true, hasOtherBrand: true });
    });

    await test.step('Check the brand and city on every rendered hotel', async () => {
      await results.selectBrand(brand);
      await expect(results.brandCheckbox(brand)).toBeChecked();

      // Require two consecutive matching snapshots. Polling never repeats the search.
      let previousTotal = 0;
      await expect.poll(async () => {
        const summary = await results.cardSummary(location, brand);
        const valid = summary.matching === summary.total && summary.cityCount === summary.total && summary.other === 0;
        const stable = valid && summary.total > 0 && previousTotal === summary.total;
        previousTotal = valid ? summary.total : 0;
        return { ...summary, stable };
      }, {
        message: 'Expect a nonempty, stable set of Dubai hotels matching the selected brand',
        intervals: [500, 750, 1000],
      }).toMatchObject({ stable: true, other: 0 });
    });
  });
});
