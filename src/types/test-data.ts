export interface FilterData {
  aktionen: {
    sale: string;
    neu: string;
    limitiert: string;
  };
  Produktart?: string[];
  Marke: string[];
  Geschenk_für: string[];
  FurWen: string[];
  brands?: string[];
  priceRanges?: {
    min?: number;
    max?: number;
  }[];
  gender?: string[];
  [key: string]: unknown;
}

export interface NavigationData {
  parfum: string;
  expectedHeadline?: string;
}

export interface TestData {
  country: string;
  locale: string;
  baseUrl: string; // Added: base URL for this country
  navigation: NavigationData;
  filters: FilterData;
  products?: {
    expectedMinCount?: number;
    sampleProductNames?: string[];
  };
  timezone?: string;
  translations?: {
    cookie?: {
      acceptAll?: string;
    };
    [key: string]: unknown;
  };
}
