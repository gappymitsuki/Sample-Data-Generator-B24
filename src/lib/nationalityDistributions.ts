/**
 * Nationality distribution utilities
 * Based on realistic inbound traveler patterns to Japan
 */

import { SeededRandom } from "./random.js";
import type { NationalityWeight } from "./scenarioTypes.js";

export const NATIONALITY_NAMES: Record<string, string> = {
  US: "United States",
  GB: "United Kingdom",
  AU: "Australia",
  CA: "Canada",
  FR: "France",
  DE: "Germany",
  IT: "Italy",
  ES: "Spain",
  KR: "South Korea",
  TW: "Taiwan",
  HK: "Hong Kong",
  SG: "Singapore",
  TH: "Thailand",
  MY: "Malaysia",
  ID: "Indonesia",
  PH: "Philippines",
  VN: "Vietnam",
  IN: "India",
  CN: "China",
  NL: "Netherlands",
  SE: "Sweden",
  NO: "Norway",
  DK: "Denmark",
  FI: "Finland",
  NZ: "New Zealand",
  MX: "Mexico",
  BR: "Brazil",
  AR: "Argentina",
  RU: "Russia",
  ZA: "South Africa",
};

export const ALL_NATIONALITIES = Object.keys(NATIONALITY_NAMES);

/**
 * Pick a nationality based on weighted distribution
 */
export function pickNationality(
  distribution: NationalityWeight[],
  random: SeededRandom
): string {
  return random.weightedPick(
    distribution.map((nw) => ({ item: nw.code, weight: nw.weight }))
  );
}

/**
 * Default distributions for different scenario types
 */

// Western-heavy hotel in Shibuya
export const HOTEL_SHIBUYA_NATIONALITIES: NationalityWeight[] = [
  { code: "US", weight: 25 },
  { code: "GB", weight: 15 },
  { code: "AU", weight: 12 },
  { code: "FR", weight: 10 },
  { code: "DE", weight: 10 },
  { code: "CA", weight: 8 },
  { code: "IT", weight: 5 },
  { code: "ES", weight: 5 },
  { code: "KR", weight: 5 },
  { code: "TW", weight: 3 },
  { code: "HK", weight: 2 },
];

// DMO Tokyo - more balanced, includes more Asian travelers
export const DMO_TOKYO_NATIONALITIES: NationalityWeight[] = [
  { code: "US", weight: 18 },
  { code: "KR", weight: 15 },
  { code: "TW", weight: 12 },
  { code: "HK", weight: 10 },
  { code: "TH", weight: 8 },
  { code: "AU", weight: 8 },
  { code: "GB", weight: 7 },
  { code: "FR", weight: 6 },
  { code: "DE", weight: 5 },
  { code: "SG", weight: 5 },
  { code: "MY", weight: 3 },
  { code: "ID", weight: 3 },
];

// Shopping mall - more Asian travelers
export const MALL_SHIBUYA_NATIONALITIES: NationalityWeight[] = [
  { code: "KR", weight: 20 },
  { code: "TW", weight: 18 },
  { code: "HK", weight: 15 },
  { code: "TH", weight: 12 },
  { code: "SG", weight: 10 },
  { code: "US", weight: 10 },
  { code: "MY", weight: 5 },
  { code: "AU", weight: 5 },
  { code: "GB", weight: 3 },
  { code: "FR", weight: 2 },
];

// Info center - very diverse
export const INFO_CENTER_NATIONALITIES: NationalityWeight[] = [
  { code: "US", weight: 15 },
  { code: "KR", weight: 12 },
  { code: "TW", weight: 10 },
  { code: "AU", weight: 10 },
  { code: "GB", weight: 9 },
  { code: "HK", weight: 8 },
  { code: "FR", weight: 7 },
  { code: "TH", weight: 6 },
  { code: "DE", weight: 5 },
  { code: "CA", weight: 5 },
  { code: "SG", weight: 4 },
  { code: "IT", weight: 3 },
  { code: "ES", weight: 2 },
  { code: "NL", weight: 2 },
  { code: "MY", weight: 2 },
];
