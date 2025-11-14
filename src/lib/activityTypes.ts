/**
 * Activity type definitions for Gappy sample data
 * Aligned with Gappy Activity JSON Schema
 */

export type ActivityCategory =
  | "Food"
  | "Nightlife"
  | "Culture"
  | "Shopping"
  | "Nature"
  | "Kids"
  | "Relax"
  | "Walk"
  | "Other";

export type PriceRangeBucket = "Free" | "¥" | "¥¥" | "¥¥¥";

export interface Activity {
  id: string;
  partnerId: string;
  title: string;
  shortDescription: string;
  category: ActivityCategory;
  area: string; // e.g. "Shibuya", "Shinjuku"
  typicalDurationMinutes: number; // e.g. 30, 60, 90
  priceRangeBucket: PriceRangeBucket;
  tags: string[];
  languagesSupported: string[]; // ISO language codes, e.g. ["en", "ja"]
}

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  "Food",
  "Nightlife",
  "Culture",
  "Shopping",
  "Nature",
  "Kids",
  "Relax",
  "Walk",
  "Other",
];

export const PRICE_RANGE_BUCKETS: PriceRangeBucket[] = ["Free", "¥", "¥¥", "¥¥¥"];

export const DURATION_BUCKETS = [15, 30, 45, 60, 90, 120, 180] as const;

export const COMMON_TAGS = [
  "instagram-worthy",
  "family-friendly",
  "indoor",
  "outdoor",
  "wheelchair-accessible",
  "english-friendly",
  "reservations-recommended",
  "takeout-available",
  "group-friendly",
  "date-spot",
  "rain-or-shine",
  "hidden-gem",
  "popular",
  "traditional",
  "modern",
  "casual",
  "upscale",
];

export const COMMON_LANGUAGES = ["en", "ja", "zh", "ko", "th", "fr", "de", "es"];
