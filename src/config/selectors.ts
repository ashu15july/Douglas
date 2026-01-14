/**
 * Structural selectors (work across all locales)
 * Locale-specific data is stored in test-data JSON files
 */
export const SELECTORS = {
  COOKIE_CONSENT: {
    Model: '[data-testid="uc-buttons-container"]',
    ACCEPT_BUTTON: '[data-testid="uc-accept-all-button"], [data-testid="uc-buttons-container"]>button:nth-child(3)',
  },
  NAVIGATION: {
    PARFUM: '[data-testid*="parfum"], nav a[href*="/parfum"], nav a[href*="/profumo"]',
    PRODUCT_OVERVIEW_HEADLINE: '[data-testid="product-overview-headline"]',
  },
  PARFUM: {
    FILTERS: '[data-testid*="filter"], [class*="filter"]',
    PRODUCTS: '[data-testid*="product"], [class*="product-card"]',
    PRODUCTS_COUNT: '.product-overview__headline-wrapper span',
    PRODUCT_TITLE: 'h2, h3, [class*="title"]',
    AKTIONEN_BUTTON: '[data-testid="menu-button-flags"]>span:nth-child(2)',
    MARKE_BUTTON: '[data-testid="menu-button-brand"]>span:nth-child(2)',
    PRODUKTART_BUTTON: '[data-testid="menu-button-classificationClassName"]>span:nth-child(2)',
    FURWEN_BUTTON: '[data-testid="menu-button-gender"]>span:nth-child(2)',
    GESCHENKFUR_BUTTON: '[data-testid="menu-button-giftFor"]>span:nth-child(2)',
    SELECTED_FACET_VALUE: '.selected-facets__value',
    SELECTED_FACET_REMOVE_ICON: '.selected-facets__value > svg',
  },
};

// Helper function for dynamic selectors (e.g., checkbox by ID)
export const CHECKBOX_BY_ID = (label: string) => `input[id="${label}"]`;


export const TIMEOUTS = {
  SHORT: 5000,
  MEDIUM: 10000,
  LONG: 30000,
} as const;
