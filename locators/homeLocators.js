function homeLocators(page) {
  const suggestions = page.locator('.tid-destination:visible');
  const dayNumbers = page.locator('.nice-dates-day_date');
  return {
    destination: page.getByPlaceholder('Where to go next?'),
    checkIn: page.locator('.tid-startingDate:visible'),
    checkOut: page.locator('.tid-endingDate:visible'),
    previousMonth: page.locator('.nice-dates-navigation_previous:visible'),
    nextMonth: page.locator('.nice-dates-navigation_next:visible'),
    currentMonth: page.locator('.nice-dates-navigation_current:visible'),
    searchButton: page.locator('.tid-SearchBtn:visible'),
    suggestions,
    citySuggestion: city => suggestions.locator('button.tid-acItem[value="' + city + '"]').first(),
    day: number => page.locator('.nice-dates-day:visible:not(.-outside)')
      .filter({ has: dayNumbers.filter({ hasText: new RegExp('^' + number + '$') }) }),
  };
}
module.exports = { homeLocators };

