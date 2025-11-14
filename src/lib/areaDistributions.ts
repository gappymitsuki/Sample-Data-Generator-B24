/**
 * Area/neighborhood distribution utilities for Tokyo
 */

import { SeededRandom } from "./random.js";

export interface AreaWeight {
  area: string;
  weight: number;
}

export const TOKYO_AREAS = [
  "Shibuya",
  "Shinjuku",
  "Harajuku",
  "Omotesando",
  "Roppongi",
  "Ginza",
  "Asakusa",
  "Ueno",
  "Akihabara",
  "Ikebukuro",
  "Ebisu",
  "Daikanyama",
  "Meguro",
  "Nakameguro",
  "Odaiba",
  "Tsukiji",
  "Tokyo Station",
  "Marunouchi",
  "Nihonbashi",
  "Kagurazaka",
  "Jimbocho",
  "Ryogoku",
  "Yanaka",
  "Kichijoji",
  "Shimokitazawa",
] as const;

export type TokyoArea = (typeof TOKYO_AREAS)[number];

/**
 * Pick an area based on weighted distribution
 */
export function pickArea(
  distribution: AreaWeight[],
  random: SeededRandom
): string {
  return random.weightedPick(
    distribution.map((aw) => ({ item: aw.area, weight: aw.weight }))
  );
}

/**
 * Scenario-specific area distributions
 */

// Hotel in Shibuya - focus on Shibuya and nearby
export const HOTEL_SHIBUYA_AREAS: AreaWeight[] = [
  { area: "Shibuya", weight: 40 },
  { area: "Harajuku", weight: 20 },
  { area: "Omotesando", weight: 15 },
  { area: "Shinjuku", weight: 10 },
  { area: "Ebisu", weight: 5 },
  { area: "Daikanyama", weight: 5 },
  { area: "Roppongi", weight: 3 },
  { area: "Ginza", weight: 2 },
];

// DMO Tokyo - comprehensive coverage
export const DMO_TOKYO_AREAS: AreaWeight[] = [
  { area: "Shibuya", weight: 12 },
  { area: "Shinjuku", weight: 12 },
  { area: "Asakusa", weight: 10 },
  { area: "Harajuku", weight: 8 },
  { area: "Ueno", weight: 7 },
  { area: "Ginza", weight: 7 },
  { area: "Akihabara", weight: 6 },
  { area: "Roppongi", weight: 6 },
  { area: "Odaiba", weight: 5 },
  { area: "Tokyo Station", weight: 5 },
  { area: "Omotesando", weight: 4 },
  { area: "Ikebukuro", weight: 4 },
  { area: "Tsukiji", weight: 3 },
  { area: "Marunouchi", weight: 3 },
  { area: "Yanaka", weight: 2 },
  { area: "Kichijoji", weight: 2 },
  { area: "Nakameguro", weight: 2 },
  { area: "Ryogoku", weight: 2 },
];

// Mall in Shibuya - very focused
export const MALL_SHIBUYA_AREAS: AreaWeight[] = [
  { area: "Shibuya", weight: 95 },
  { area: "Harajuku", weight: 3 },
  { area: "Omotesando", weight: 2 },
];

// Info center in Shibuya - focus on tourist areas
export const INFO_CENTER_AREAS: AreaWeight[] = [
  { area: "Shibuya", weight: 25 },
  { area: "Asakusa", weight: 15 },
  { area: "Shinjuku", weight: 12 },
  { area: "Harajuku", weight: 10 },
  { area: "Ueno", weight: 8 },
  { area: "Ginza", weight: 7 },
  { area: "Akihabara", weight: 6 },
  { area: "Odaiba", weight: 5 },
  { area: "Roppongi", weight: 4 },
  { area: "Tokyo Station", weight: 3 },
  { area: "Omotesando", weight: 3 },
  { area: "Tsukiji", weight: 2 },
];

/**
 * Get nearby areas for a given area (for activity suggestions)
 */
export function getNearbyAreas(area: string): string[] {
  const nearby: Record<string, string[]> = {
    Shibuya: ["Harajuku", "Omotesando", "Ebisu", "Daikanyama", "Meguro"],
    Shinjuku: ["Harajuku", "Shibuya", "Ikebukuro", "Kagurazaka"],
    Harajuku: ["Shibuya", "Omotesando", "Shinjuku"],
    Omotesando: ["Harajuku", "Shibuya", "Aoyama"],
    Roppongi: ["Azabu", "Hiroo", "Shibuya"],
    Ginza: ["Tokyo Station", "Marunouchi", "Tsukiji", "Nihonbashi"],
    Asakusa: ["Ueno", "Ryogoku", "Tokyo Skytree"],
    Ueno: ["Asakusa", "Akihabara", "Yanaka"],
    Akihabara: ["Ueno", "Tokyo Station", "Kanda"],
    Ikebukuro: ["Shinjuku", "Mejiro"],
  };

  return nearby[area] || [];
}
