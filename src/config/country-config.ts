import { TestDataLoader } from '../utils/test-data-loader';

export function getBaseUrl(countryCode?: string): string {
  // Try environment variable first
  if (process.env.BASE_URL) {
    return process.env.BASE_URL;
  }

  // Try to get from test data
  if (countryCode) {
    const testData = TestDataLoader.loadTestData(countryCode);
    if (testData.baseUrl) {
      return testData.baseUrl;
    }
  }

  // Try current locale's test data
  const testData = TestDataLoader.loadTestData();
  if (testData.baseUrl) {
    return testData.baseUrl;
  }

  // Fallback to Germany
  return 'https://www.douglas.de/de';
}

export function getLocale(countryCode?: string): string {
  // Try environment variable first
  if (process.env.LOCALE) {
    return process.env.LOCALE;
  }

  // Try to get from test data
  const testData = TestDataLoader.loadTestData(countryCode);
  return testData.locale || 'de-DE';
}

export function getTimezone(countryCode?: string): string {
  const testData = TestDataLoader.loadTestData(countryCode);
  return testData.timezone || 'Europe/Berlin';
}

export function getTranslation(key: string): string {
  const testData = TestDataLoader.loadTestData();
  const keys = key.split('.');
  let value: unknown = testData.translations || {};
  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = (value as Record<string, unknown>)[k];
    } else {
      return '';
    }
  }

  return typeof value === 'string' ? value : '';
}
