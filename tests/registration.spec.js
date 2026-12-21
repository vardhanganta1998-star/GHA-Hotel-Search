const { test, expect } = require('../fixtures/testFixtures');

test.describe('Registration Form Validation', () => {
  test('Every required step-one field displays its own validation message', async ({ form, registrationData }) => {
    await form.open();
    await expect(form.language).toHaveValue(registrationData.defaultLanguage);
    await form.selectDropdown('language', registrationData.emptyLanguage);
    await form.next.click();
    for (const name of ['firstName', 'lastName', 'email', 'city', 'country', 'language']) {
      await test.step(name + ' is required', async () => {
        await expect(form.requiredError(name)).toBeVisible();
      });
    }
    for (const field of [form.firstName, form.lastName, form.email, form.city]) {
      await expect(field).toHaveAttribute('aria-invalid', 'true');
    }
    await expect(form.stepOne).toBeVisible();
  });

  test('Malformed email shows its format error on blur', async ({ form, registrationData }) => {
    await form.open();
    await form.email.fill(registrationData.invalidEmail);
    await form.city.click();
    await expect(form.emailError).toBeVisible();
    await expect(form.email).toHaveAttribute('aria-invalid', 'true');
    await expect(form.stepOne).toBeVisible();
  });

  test('Names, city, language, country and conditional state accept selections', async ({ form, registrationData }) => {
    await form.open();
    await form.fillNamesAndCity(registrationData);
    await form.selectDropdown('country', registrationData.country);
    await expect(form.state).toBeVisible();
    await form.selectDropdown('state', registrationData.state);
    await form.selectDropdown('language', registrationData.alternateLanguage);
    for (const name of ['firstName', 'lastName', 'city', 'country', 'state']) {
      await expect(form[name]).toHaveValue(registrationData[name]);
    }
    for (const name of ['firstName', 'lastName', 'city']) {
      await expect(form[name]).toHaveAttribute('aria-invalid', 'false');
    }
    await expect(form.language).toHaveValue(registrationData.alternateLanguage);
    await expect(form.mandatoryErrors).toHaveCount(0);
    await expect(form.stepOne).toBeVisible();
  });
});
