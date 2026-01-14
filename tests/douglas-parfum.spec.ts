import { test, expect } from '../src/fixtures/test-fixtures';
import { TestDataLoader } from '../src/utils/test-data-loader';
import { getBaseUrl } from '../src/config/country-config';
import { SELECTORS } from '../src/config/selectors';

test.describe('Douglas Parfum Test', () => {
  // Get base URL from test data or environment
  const baseUrl = getBaseUrl();
  
  // Load test data based on locale/country
  const testData = TestDataLoader.loadTestData();

  test('should navigate to Douglas, handle cookies, click Parfum, and filter products', async ({
    page,
    cookieConsentPage,
    navigationPage,
    parfumPage,
  }) => {
    // Step 1: Navigate to provided URL
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveURL(new RegExp('douglas'));

    // Step 2: Handle cookie consent
    await cookieConsentPage.acceptAllCookies();
    
    // Validate: Verify we're still on the main page (not redirected)
    const urlAfterCookies = page.url();
    expect(urlAfterCookies).toMatch(/douglas/);

    // Step 3: Click on Parfum
    await navigationPage.clickParfum();

    // Step 4: Apply Aktionen filters using test data
    await parfumPage.applyAktionenFilter(testData.filters.aktionen.sale);
    const saleItems = await parfumPage.extractCount(parfumPage.page.locator(SELECTORS.PARFUM.PRODUCTS_COUNT));
    console.log("Total perfume on sale ", saleItems);

    await parfumPage.applyMarkeFilter(testData.filters.Marke[1]);
    const markeItems = await parfumPage.extractCount(parfumPage.page.locator(SELECTORS.PARFUM.PRODUCTS_COUNT));
    console.log("Total marke items are ", markeItems);

    /*await parfumPage.applyAktionenFilter(testData.filters.aktionen.neu);
    const newItems = await parfumPage.extractCount(parfumPage.page.locator(SELECTORS.PARFUM.PRODUCTS_COUNT));
    console.log("Total new perfume are ", newItems);
    await parfumPage.applyAktionenFilter(testData.filters.aktionen.limitiert);
    const limitedItems = await parfumPage.extractCount(parfumPage.page.locator(SELECTORS.PARFUM.PRODUCTS_COUNT));
    console.log("Total limited perfume are ", limitedItems);*/
  });
});

