function registrationLocators(page) {
  const field = placeholder => page.getByPlaceholder(placeholder, { exact: true });
  const fields = {
    firstName: field('Your first name'),
    lastName: field('Your last name'),
    email: field('Your email address'),
    city: field('Your city'),
    language: field('Please enter your language'),
    country: field('Select your country'),
    state: field('Select your state'),
  };
  return {
    ...fields,
    next: page.locator('.tid-nextBtn'),
    stepOne: page.getByText('Step 1 of 3', { exact: true }),
    mandatoryErrors: page.getByText('This field is mandatory.', { exact: true }),
    emailError: page.getByText('Please enter a valid email address.', { exact: true }),
    // Observed field container holds its input and adjacent validation message.
    requiredError: name => fields[name].locator('../..')
      .getByText('This field is mandatory.', { exact: true }),
    option: name => page.getByRole('option', { name, exact: true }),
  };
}
module.exports = { registrationLocators };
