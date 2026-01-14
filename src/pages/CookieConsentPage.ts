import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS, TIMEOUTS } from '../config/selectors';
import { findVisibleElement } from '../utils/test-utils';

/**
 * Page Object Model for Cookie Consent handling
 */
export class CookieConsentPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Accept all cookies
   * Waits for modal, checks for accept button, then clicks it
   * Also ensures UserCentrics is initialized
   */
  async acceptAllCookies(): Promise<void> {
    try {
      // Step 1: Wait for UserCentrics to be initialized (important for React app)
      console.log('Waiting for UserCentrics to be initialized...');
      const modalSelector = SELECTORS.COOKIE_CONSENT.Model;
      await this.page.waitForFunction(
        (selector: string) => {
          const win = window as { UserCentrics?: unknown; UC_UI?: unknown };
          return win.UserCentrics !== undefined || 
                 win.UC_UI !== undefined ||
                 document.querySelector(selector) !== null;
        },
        modalSelector,
        { timeout: TIMEOUTS.LONG }
      ).catch(() => {
        console.log('UserCentrics might not be available, continuing...');
      });

      // Step 2: Wait for cookie modal to appear and be interactive
      console.log('Waiting for cookie consent modal...');
      await this.page.waitForSelector(SELECTORS.COOKIE_CONSENT.Model, { 
        state: 'visible', 
        timeout: TIMEOUTS.MEDIUM 
      });
      
      // Step 3: Wait for accept button to be visible and ready (no hard delay)
      await this.page.waitForSelector(SELECTORS.COOKIE_CONSENT.ACCEPT_BUTTON, {
        state: 'visible',
        timeout: TIMEOUTS.MEDIUM
      }).catch(() => {
        // Button might use different selector, continue
      });

      // Step 4: Check if accept button is visible
      const acceptButton = await findVisibleElement(this.page, SELECTORS.COOKIE_CONSENT.ACCEPT_BUTTON);
      
      if (!acceptButton) {
        console.log('Cookie accept button not found - may already be accepted');
        return;
      }

      // Step 5: Click the accept button
      console.log('Cookie consent button found, clicking...');
      await acceptButton.click({ timeout: TIMEOUTS.MEDIUM });
      
      // Step 6: Wait for modal to disappear (no hard delay - wait for actual disappearance)
      await this.page.waitForSelector(SELECTORS.COOKIE_CONSENT.Model, { 
        state: 'hidden', 
        timeout: TIMEOUTS.MEDIUM 
      }).catch(() => {
        // Modal might disappear quickly, that's OK
      });
      
      console.log('Cookie consent accepted successfully');
      
    } catch (error) {
      console.warn('Cookie consent handling:', error);
    }
  }

  /**
   * Check and accept cookies (can be called multiple times)
   */
  async checkAndAcceptCookies(): Promise<void> {
    await this.acceptAllCookies();
  }
}
