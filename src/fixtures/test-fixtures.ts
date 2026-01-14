import { test as base } from '@playwright/test';
import { CookieConsentPage } from '../pages/CookieConsentPage';
import { NavigationPage } from '../pages/NavigationPage';
import { ParfumPage } from '../pages/ParfumPage';

/**
 * Extended test fixtures with page objects
 */
type TestFixtures = {
  cookieConsentPage: CookieConsentPage;
  navigationPage: NavigationPage;
  parfumPage: ParfumPage;
};

export const test = base.extend<TestFixtures>({
  cookieConsentPage: async ({ page }, use) => {
    await use(new CookieConsentPage(page));
  },

  navigationPage: async ({ page }, use) => {
    await use(new NavigationPage(page));
  },

  parfumPage: async ({ page }, use) => {
    await use(new ParfumPage(page));
  },
});

export { expect } from '@playwright/test';

