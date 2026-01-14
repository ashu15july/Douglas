import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { SELECTORS, TIMEOUTS, CHECKBOX_BY_ID } from '../config/selectors';

/**
 * Page Object Model for Parfum/Category page
 */
export class ParfumPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }


  async waitForFilterResults(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    try {
      await this.page.waitForSelector(SELECTORS.PARFUM.PRODUCTS, {
        timeout: TIMEOUTS.MEDIUM,
        state: 'attached',
      });
    } catch {
      // Products container might not be visible if no results, that's OK
    }
  }


  async openAktionen(): Promise<void> {
    const headline = this.page.locator(SELECTORS.NAVIGATION.PRODUCT_OVERVIEW_HEADLINE);
    if (!(await headline.isVisible())) {
      await this.page.reload();
    }
    await expect(headline).toBeVisible();
    const aktionenButton = this.page.locator(SELECTORS.PARFUM.AKTIONEN_BUTTON);
    await aktionenButton.waitFor({ state: 'visible', timeout: TIMEOUTS.MEDIUM });
    await aktionenButton.click({ timeout: TIMEOUTS.MEDIUM });
    await new Promise(resolve => setTimeout(resolve, 1500)); 
  }

  async openProduktart(): Promise<void> {
    const headline = this.page.locator(SELECTORS.NAVIGATION.PRODUCT_OVERVIEW_HEADLINE);
    if (!(await headline.isVisible())) {
      await this.page.reload();
    }
    await expect(headline).toBeVisible();
    const produktartButton = this.page.locator(SELECTORS.PARFUM.PRODUKTART_BUTTON);
    await produktartButton.waitFor({ state: 'visible', timeout: TIMEOUTS.MEDIUM });
    await produktartButton.click({ timeout: TIMEOUTS.MEDIUM });
    await new Promise(resolve => setTimeout(resolve, 1500)); 
  }

  async openMarke(): Promise<void> {
    const headline = this.page.locator(SELECTORS.NAVIGATION.PRODUCT_OVERVIEW_HEADLINE);
    if (!(await headline.isVisible())) {
      await this.page.reload();
    }
    await expect(headline).toBeVisible();
    const markeButton = this.page.locator(SELECTORS.PARFUM.MARKE_BUTTON);
    await markeButton.waitFor({ state: 'visible', timeout: TIMEOUTS.MEDIUM });
    await markeButton.click({ timeout: TIMEOUTS.MEDIUM });
    await new Promise(resolve => setTimeout(resolve, 1500)); 
  }

  async openFurWen(): Promise<void> {
    const headline = this.page.locator(SELECTORS.NAVIGATION.PRODUCT_OVERVIEW_HEADLINE);
    if (!(await headline.isVisible())) {
      await this.page.reload();
    }
    await expect(headline).toBeVisible();
    const furWenButton = this.page.locator(SELECTORS.PARFUM.FURWEN_BUTTON);
    await furWenButton.waitFor({ state: 'visible', timeout: TIMEOUTS.MEDIUM });
    await furWenButton.click({ timeout: TIMEOUTS.MEDIUM });
    await new Promise(resolve => setTimeout(resolve, 1500)); 
  }

  async openGeschenkFur(): Promise<void> {
    const headline = this.page.locator(SELECTORS.NAVIGATION.PRODUCT_OVERVIEW_HEADLINE);
    if (!(await headline.isVisible())) {
      await this.page.reload();
    }
    await expect(headline).toBeVisible();
    const geschenkfurButton = this.page.locator(SELECTORS.PARFUM.GESCHENKFUR_BUTTON);
    await geschenkfurButton.waitFor({ state: 'visible', timeout: TIMEOUTS.MEDIUM });
    await geschenkfurButton.click({ timeout: TIMEOUTS.MEDIUM });
    await new Promise(resolve => setTimeout(resolve, 1500)); 
  }

  /**
   * Toggle checkbox by label
   */
  async toggleCheckbox(label: string): Promise<void> {
    const checkbox = this.page.locator(CHECKBOX_BY_ID(label));
    await checkbox.waitFor({ state: 'visible', timeout: TIMEOUTS.MEDIUM });
    await checkbox.click({ timeout: TIMEOUTS.MEDIUM });
    await new Promise(resolve => setTimeout(resolve, 1000)); 
  }

  /**
   * Verify selected facet text
   */
  async verifySelectedFacetText(expectedText: string): Promise<void> {
    const facets = this.page.locator(SELECTORS.PARFUM.SELECTED_FACET_VALUE);
  
    const count = await facets.count();  
    for (let i = 0; i < count; i++) {
      const text = (await facets.nth(i).textContent())?.trim() || '';
      if (text.includes(expectedText)) {
        return; 
      }
    }
    throw new Error(`Expected text "${expectedText}" not found in selected facets`);
  }

  async verifyProductsCount(expectedCount: string): Promise<void> {
    await expect(
      this.page.locator(SELECTORS.PARFUM.PRODUCTS_COUNT)
    ).toContainText(expectedCount);
  }

  async extractLocatorText(locator: Locator): Promise<string> {
    await locator.waitFor({ state: 'visible' });
    const text = (await locator.textContent())?.trim() || '';  
    return text;
  }

  async extractCount(locator: Locator): Promise<number> {
    await locator.waitFor({ state: 'visible' });
    const rawText = (await locator.textContent()) || '';
    const match = rawText.match(/[\d.,]+/);
    if (!match) return 0;
    const normalized = match[0].replace(/[.,]/g, '');
    return Number(normalized);
  }
  
  
  async applyAktionenFilter(filterName: string): Promise<void> {  
    await this.removeFilter();
    await new Promise(resolve => setTimeout(resolve, 1000));
    await this.openAktionen();    
    await this.toggleCheckbox(filterName);
    await this.waitForFilterResults();
    await new Promise(resolve => setTimeout(resolve, 2000));
    const selectedFacet = this.page.locator(SELECTORS.PARFUM.SELECTED_FACET_VALUE);
    if (!(await selectedFacet.isVisible())) {
      await this.page.reload();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    await this.verifySelectedFacetText(filterName);
    console.log(`${filterName} filter applied`);
  }

  async applyMarkeFilter(filterName: string): Promise<void> {  
    await new Promise(resolve => setTimeout(resolve, 1000));
    await this.openMarke();    
    await this.toggleCheckbox(filterName);
    await this.waitForFilterResults();
    await new Promise(resolve => setTimeout(resolve, 2000));
    const selectedFacet = this.page.locator(SELECTORS.PARFUM.SELECTED_FACET_VALUE);
    if (!(await selectedFacet.isVisible())) {
      await this.page.reload();
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    await this.verifySelectedFacetText(filterName);
    console.log(`${filterName} filter applied`);
  }
  

  async removeFilter(): Promise<void> {
    try {
      const selectedFacetIcons = this.page.locator(SELECTORS.PARFUM.SELECTED_FACET_REMOVE_ICON);
      await selectedFacetIcons.first().waitFor({ state: 'attached', timeout: 2000 }).catch(() => null);
      
      const count = await selectedFacetIcons.count();

      if (count > 0) {
        for (let i = 0; i < count; i++) {
          const icon = selectedFacetIcons.first();
          await icon.waitFor({ state: 'visible', timeout: 2000 });
          await icon.click({ timeout: TIMEOUTS.MEDIUM });
          await new Promise(resolve => setTimeout(resolve, 800)); 
        }
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    } catch (error) {
      console.warn('Cookie consent handling:', error);
    }
  }
}
