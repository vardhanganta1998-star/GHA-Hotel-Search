// Use local calendar dates at noon to avoid UTC date shifts.
function nextMonthStay(today) {
  const date = day => new Date(today.getFullYear(), today.getMonth() + 1, day, 12);
  const format = day => date(day).toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  }).replace('Sept ', 'Sep ');
  const arrivalDay = 15;
  const departureDay = 18;
  return {
    arrivalDay,
    departureDay,
    month: date(arrivalDay).toLocaleString('en-US', { month: 'long' }),
    arrival: format(arrivalDay),
    departure: format(departureDay),
  };
}

module.exports = { nextMonthStay };
