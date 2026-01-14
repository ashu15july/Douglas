import { Page, Locator } from '@playwright/test';

/**
 * Utility functions
 */

export async function waitForPageLoad(page: Page): Promise<void> {
  await page.waitForLoadState('networkidle');
}

/**
 * Detect locale from URL
 */
export function getLocaleFromUrl(url: string): string {
  if (url.includes('douglas.de')) return 'de-DE';
  if (url.includes('douglas.it')) return 'it-IT';
  if (url.includes('douglas.fr')) return 'fr-FR';
  if (url.includes('douglas.co.uk')) return 'en-GB';
  return 'de-DE';
}

/**
 * Find first visible element from selectors
 * Accepts comma-separated string or direct selector string
 */
export async function findVisibleElement(
  page: Page,
  selectors: string | undefined
): Promise<Locator | null> {
  if (!selectors) return null;
  
  // Split by comma to handle multiple selectors
  const selectorList = selectors.split(',').map((s) => s.trim()).filter(Boolean);
  
  for (const selector of selectorList) {
    try {
      const locator = page.locator(selector).first();
      if (await locator.isVisible({ timeout: 2000 }).catch(() => false)) {
        return locator;
      }
    } catch {
      continue;
    }
  }
  return null;
}
