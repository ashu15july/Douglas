import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS, TIMEOUTS } from '../config/selectors';


export class NavigationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }


  async clickParfum(): Promise<void> {
    console.log('Clicking on Parfum...');
    await this.page.waitForSelector(SELECTORS.NAVIGATION.PARFUM, {
      state: 'visible',
      timeout: TIMEOUTS.MEDIUM,
    });
    const parfumLink = this.page.locator(SELECTORS.NAVIGATION.PARFUM).first();
    await parfumLink.click({ timeout: TIMEOUTS.MEDIUM });
    await this.page.waitForURL(/.*(parfum|profumo).*/i, { timeout: TIMEOUTS.MEDIUM }).catch(() => {
    });
    await this.page.waitForLoadState('domcontentloaded', { timeout: TIMEOUTS.MEDIUM });
    await this.page.mouse.move(0, 0);
    const headline = this.page.locator(SELECTORS.NAVIGATION.PRODUCT_OVERVIEW_HEADLINE);
    if (!(await headline.isVisible())) {
      await this.page.reload();
    }
    await expect(headline).toBeVisible();
    const currentUrl = this.page.url().toLowerCase();
    const isParfumPage = currentUrl.includes('parfum') || currentUrl.includes('profumo');
    expect(isParfumPage).toBeTruthy();
  }
}
