# GHA DISCOVERY | Hotel search automation

**QA Automation Engineer Homework | Option 1**

Can a guest search for a three-night stay in Dubai and narrow the results to Anantara hotels? Two Playwright tests cover this journey and the calendar restriction on past dates.

## Quick start

Install Node.js 24 with npm and desktop Google Chrome. Clone this repository or download and extract the ZIP from GitHub. Then open a terminal in the project folder containing `package.json`.

```sh
npm ci
npm run check
```

`npm ci` installs the versions in `package-lock.json`. The check command lists two hotel tests and three optional registration tests without visiting the website.

### Run the two hotel tests

The default target is [GHA DISCOVERY](https://www.ghadiscovery.com). For a single live run with Chrome visible, use

```sh
npm run test:hotel -- --headed
```

For a headless run, omit `-- --headed`. Open the HTML report afterwards with `npm run report`.

The suite uses one worker, a 650 ms action delay, zero retries and a one-failure limit. If the site presents a challenge or rate limit, stop and record the time, affected step and status. Keep failure screenshots in `test-results/` private and review them before sharing.

## What the tests verify

| Scenario | Action | Expected outcome |
| --- | --- | --- |
| Past dates (negative) | Open the check-in calendar. | The previous-month control and yesterday have disabled styling. On the first of the month, only the navigation control is checked. |
| Search and filter (positive) | Search Dubai for the 15th to the 18th of next month, then select Anantara Hotels & Resorts. | The results page retains Dubai and both dates. All visible cards show Dubai, United Arab Emirates. After filtering, the checkbox is selected and at least one hotel remains. Every visible card matches both city and brand. |

**Why check the results before filtering?** If every hotel already belongs to Anantara, a broken filter could appear to work. The test first requires at least one card without the selected brand. If this condition fails, check the available inventory before reporting a defect.

After filtering, the test checks each visible card for the exact city and the accessible name of its brand link. It requires two consecutive checks with the same nonzero count and matching labels. This catches a temporarily empty list during refresh. Cards loaded later or on other pages remain outside the check.

## Design and configuration

I chose Playwright Test with JavaScript for its isolated browser contexts, retrying assertions and built-in HTML reports. Search and filtering share one test so the suite can verify the change in results with a single search.

| Location | Responsibility |
| --- | --- |
| `tests/hotel-search.spec.js` | Guest actions and expected outcomes |
| `pages/` and `locators/` | Page interactions, hotel card inspection and selectors |
| `fixtures/testFixtures.js` | Page objects and fresh test data for each test |
| `test-data/testData.js` and `utils/stay.js` | Destination, brand, synthetic registration inputs and next month's dates |
| `playwright.config.js` | Browser, target site, pacing and reporting |

No credentials or customer data are required. Set `BASE_URL` to target an approved QA environment. `SLOW_MO_MS` controls the action delay. To use bundled Chromium, run `npx playwright install chromium` and set `BROWSER_CHANNEL` to `chromium`.

### Optional registration coverage

`npm run test:registration` runs three separate checks on step one of registration. They cover required field messages, malformed email on blur and form selections including the state field shown for India. The tests stop before account creation. Acceptance of a corrected email remains unverified. `npm test` runs all five tests.

## Verification and limitations

- **Live Chrome run, 22 December 2026.** Both hotel tests passed in 16.0 seconds with no retries. The calendar test took 2.9 seconds and the Dubai search with filtering took 11.9 seconds.
- **Automation finding.** An earlier text check missed the brand on both results. The page snapshot identified the brand as a link. Checking its exact accessible name within each card resolved the failure. No product defect was confirmed.
- **Local verification.** Keeping an unrelated hotel in the filtered results caused the revised assertion to fail with one unmatched card.
- **Next steps in QA.** Use a known mix of brands and compare hotel IDs across all pages. Check that clearing the filter restores the original results, then cover empty inventory and the first day of the month with a controlled browser clock.

## AI Assistance

OpenAI Codex assisted with framework development, debugging and documentation. The implementation was verified through local checks and successful live execution of both hotel search tests.
