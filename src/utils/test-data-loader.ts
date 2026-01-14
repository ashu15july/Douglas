import * as fs from 'fs';
import * as path from 'path';
import { TestData } from '../types/test-data';
import { getLocaleFromUrl } from './test-utils';


export class TestDataLoader {
  private static testDataCache: Map<string, TestData> = new Map();
  

  private static getTestDataDir(): string {
    return path.resolve(__dirname, '../../test-data');
  }


  private static getCountryCode(locale: string): string {
    return locale.split('-')[0].toLowerCase();
  }


  private static getLocale(): string {
    // Try environment variable first
    if (process.env.LOCALE) {
      return process.env.LOCALE;
    }

    // Try to detect from BASE_URL
    if (process.env.BASE_URL) {
      return getLocaleFromUrl(process.env.BASE_URL);
    }

    // Default to Germany
    return 'de-DE';
  }


  static loadTestData(countryCode?: string): TestData {
    // Determine country code
    let country = countryCode;
    
    if (!country) {
      const locale = this.getLocale();
      country = this.getCountryCode(locale);
    }

    // Check cache first
    if (this.testDataCache.has(country)) {
      return this.testDataCache.get(country)!;
    }

    // Load from JSON file
    const filePath = path.join(this.getTestDataDir(), `${country}.json`);
    
    if (!fs.existsSync(filePath)) {
      console.warn(`Test data file not found: ${filePath}. Using default test data.`);
      // Return default test data structure
      return this.getDefaultTestData(country);
    }

    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const testData: TestData = JSON.parse(fileContent);
      
      // Validate required fields
      if (!testData.navigation || !testData.filters) {
        throw new Error(`Invalid test data structure in ${filePath}`);
      }

      // Cache the loaded data
      this.testDataCache.set(country, testData);
      
      console.log(`Loaded test data for country: ${country}`);
      return testData;
    } catch (error) {
      console.error(`Error loading test data from ${filePath}:`, error);
      return this.getDefaultTestData(country);
    }
  }


  private static getDefaultTestData(country: string): TestData {
    const countryUpper = country.toUpperCase();
    const defaultConfigs: Record<string, Partial<TestData>> = {
      DE: {
        locale: 'de-DE',
        baseUrl: 'https://www.douglas.de/de',
        timezone: 'Europe/Berlin',
      },
      IT: {
        locale: 'it-IT',
        baseUrl: 'https://www.douglas.it/it',
        timezone: 'Europe/Rome',
      },
      FR: {
        locale: 'fr-FR',
        baseUrl: 'https://www.douglas.fr/fr',
        timezone: 'Europe/Paris',
      },
      EN: {
        locale: 'en-GB',
        baseUrl: 'https://www.douglas.co.uk/en',
        timezone: 'Europe/London',
      },
    };

    const defaultConfig = defaultConfigs[countryUpper] || defaultConfigs.DE;
    
    return {
      country: countryUpper,
      locale: defaultConfig.locale || 'de-DE',
      baseUrl: defaultConfig.baseUrl || 'https://www.douglas.de/de',
      navigation: {
        parfum: 'Parfum',
      },
      filters: {
        aktionen: {
          sale: 'Sale',
          neu: 'NEU',
          limitiert: 'Limitiert',
        },
        Marke: [],
        Geschenk_für: [],
        FurWen: []
      },
      timezone: defaultConfig.timezone || 'Europe/Berlin',
    };
  }


  static getAvailableCountries(): string[] {
    const testDataDir = this.getTestDataDir();
    if (!fs.existsSync(testDataDir)) {
      return [];
    }

    return fs
      .readdirSync(testDataDir)
      .filter(file => file.endsWith('.json') && file !== 'README.md')
      .map(file => file.replace('.json', ''))
      .filter(Boolean);
  }
}
