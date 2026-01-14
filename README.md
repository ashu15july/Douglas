# Douglas Playwright Test Framework

This is a Playwright-based test automation framework for testing the Douglas e-commerce website across different countries and locales. It's built with TypeScript and uses the Page Object Model pattern to keep things maintainable.

## What it does

The framework tests the Douglas perfume section, handling cookie consent, navigation, and product filtering across different country stores (Germany, Italy, France, UK). Each country has its own test data file with locale-specific selectors, translations, and filter options.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Chrome or Edge browser installed (for local testing)

## Getting Started

1. Clone the repo and install dependencies:
```bash
npm install
```

2. Set up your environment variables. Create a `.env` file in the root directory:
```env
BASE_URL=https://www.douglas.de/de
LOCALE=de-DE
CI=false
```

The `BASE_URL` and `LOCALE` are optional - if you don't set them, it'll default to the German store. The `CI` flag controls whether tests run in CI mode (sequential, with retries) or local mode (parallel, faster).

3. Run the tests:
```bash
npm test
```

For headed mode (see the browser):
```bash
npm run test:headed
```

## Project Structure

```
├── src/
│   ├── config/          # Configuration files (selectors, country config)
│   ├── fixtures/         # Playwright test fixtures
│   ├── pages/            # Page Object Model classes
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions
├── test-data/            # Country-specific test data (JSON files)
├── tests/                # Test specs
└── playwright.config.ts  # Playwright configuration
```

## Test Data Management

Each country has its own JSON file in `test-data/` (e.g., `de.json`, `it.json`, `fr.json`). These files contain:
- Base URLs and locale settings
- Navigation text (like "Parfum" vs "Profumo")
- Filter options specific to that locale
- Cookie consent button text
- Timezone settings

The `TestDataLoader` class automatically picks the right file based on your `LOCALE` env variable or the `BASE_URL`. If you're testing the Italian store, it'll load `it.json` automatically.

## Running Tests for Different Countries

You can test different country stores by changing your `.env` file:

**Germany:**
```env
BASE_URL=https://www.douglas.de/de
LOCALE=de-DE
```

**Italy:**
```env
BASE_URL=https://www.douglas.it/it
LOCALE=it-IT
```

**France:**
```env
BASE_URL=https://www.douglas.fr/fr
LOCALE=fr-FR
```

## Available Scripts

- `npm test` - Run all tests
- `npm run test:headed` - Run tests with browser visible
- `npm run test:chrome` - Run only on Chrome
- `npm run test:edge` - Run only on Edge
- `npm run test:parallel` - Run on both Chrome and Edge in parallel
- `npm run test:report` - Open Playwright HTML report
- `npm run test:allure` - Generate and open Allure report

## Page Objects

The framework uses Page Object Model, so each page has its own class:

- `CookieConsentPage` - Handles cookie consent dialogs
- `NavigationPage` - Main navigation actions
- `ParfumPage` - Product listing and filtering logic

All selectors are centralized in `src/config/selectors.ts` to make maintenance easier. If a selector breaks, you only need to update it in one place.

## CI/CD Integration

The framework is set up to work in CI environments. When `CI=true` is set (which most CI systems do automatically), tests will:
- Run sequentially (1 worker) for stability
- Retry failed tests once
- Block `test.only()` to prevent accidentally skipping tests

For local development, keep `CI=false` in your `.env` to get faster parallel execution.

## Reports

The framework generates multiple report formats:
- **HTML Report**: `playwright-report/index.html` - Standard Playwright report
- **Allure Report**: More detailed with screenshots and videos
- **JSON Report**: `test-results.json` - For programmatic processing

Run `npm run test:report` to view the HTML report, or `npm run test:allure` for the Allure report.

## Adding a New Country

To add support for a new country:

1. Create a new JSON file in `test-data/` (e.g., `es.json` for Spain)
2. Copy the structure from `de.json` and update the values:
   - `country`, `locale`, `baseUrl`
   - `navigation.parfum` (the text for the Parfum link in that language)
   - `filters` with locale-specific filter options
   - `timezone` for that country

The `TestDataLoader` will automatically pick it up based on the locale.

## Notes

- Tests are currently set to run in headed mode (`headless: false`) by default. Change this in `playwright.config.ts` if you want headless runs.
- The framework uses custom browser launch arguments to avoid detection (`--disable-blink-features=AutomationControlled`).
- Timeouts are set to 180 seconds per test, which should be enough for slow network conditions.
- Screenshots and videos are only captured on failure to save space.

## Troubleshooting

**Tests are timing out:**
- Check your internet connection
- The site might be slow - try increasing timeouts in `playwright.config.ts`
- Some filters might take longer to load - the framework has retry logic built in

**Selectors not working:**
- The site structure might have changed - update selectors in `src/config/selectors.ts`
- Some selectors use multiple fallbacks (e.g., `[data-testid*="parfum"], nav a[href*="/parfum"]`)

**Wrong country data loading:**
- Check your `.env` file has the correct `LOCALE` or `BASE_URL`
- Verify the corresponding JSON file exists in `test-data/`


