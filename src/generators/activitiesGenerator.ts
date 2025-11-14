/**
 * Activities generator - generates realistic Gappy activities
 */

import { SeededRandom } from "../lib/random.js";
import type { Activity, ActivityCategory, PriceRangeBucket } from "../lib/activityTypes.js";
import {
  COMMON_TAGS,
  COMMON_LANGUAGES,
  DURATION_BUCKETS,
} from "../lib/activityTypes.js";
import type { ScenarioConfig } from "../lib/scenarioTypes.js";
import { pickArea } from "../lib/areaDistributions.js";

interface GenerateActivitiesOptions {
  count: number;
  scenario: ScenarioConfig;
  seed?: string;
}

// Sample activity titles by category and area
const ACTIVITY_TITLES: Record<string, string[]> = {
  Food: [
    "Authentic Ramen Experience",
    "Sushi Making Workshop",
    "Izakaya Bar Hopping Tour",
    "Traditional Tempura Restaurant",
    "Wagyu BBQ Experience",
    "Street Food Tour",
    "Kaiseki Dinner Course",
    "Japanese Curry House",
    "Takoyaki Stand",
    "Monjayaki Restaurant",
    "Yakitori Alley",
    "Tea House Matcha Experience",
    "Tonkatsu Master Chef",
    "Okonomiyaki Cooking Class",
    "Conveyor Belt Sushi Adventure",
  ],
  Nightlife: [
    "Karaoke Lounge Experience",
    "Jazz Bar & Live Music",
    "Rooftop Sky Bar",
    "Craft Beer Tasting",
    "DJ Club Night",
    "Sake Bar Tasting Tour",
    "Night Market Food Stalls",
    "Late Night Ramen Crawl",
    "Entertainment District Tour",
    "Piano Bar & Cocktails",
    "Underground Music Venue",
    "Night Photography Walk",
  ],
  Culture: [
    "Traditional Tea Ceremony",
    "Kabuki Theater Show",
    "Samurai Museum Visit",
    "Calligraphy Workshop",
    "Kimono Rental & Photo",
    "Temple Morning Prayer",
    "Japanese Garden Tour",
    "Edo Museum Experience",
    "Traditional Craft Workshop",
    "Sumo Wrestling Morning Practice",
    "Ikebana Flower Arrangement",
    "Buddhist Temple Visit",
    "Historic District Walk",
    "Art Gallery Tour",
    "Traditional Music Performance",
  ],
  Shopping: [
    "Vintage Fashion District",
    "Electronics & Gadgets Shop",
    "Traditional Craft Market",
    "Designer Boutique Street",
    "Department Store Experience",
    "Anime & Manga Store",
    "Beauty & Cosmetics Mall",
    "Antique & Vintage Shop",
    "Streetwear District",
    "Souvenir Shopping Area",
    "Character Goods Store",
    "Japanese Stationery Shop",
    "Bookstore & Cafe",
  ],
  Nature: [
    "Cherry Blossom Park",
    "Japanese Garden Stroll",
    "River Cruise",
    "Mountain Hiking Trail",
    "Botanical Garden Visit",
    "Waterfront Park Walk",
    "Shrine Forest Path",
    "Seasonal Flower Garden",
    "Lake View Picnic Spot",
    "Urban Green Space",
  ],
  Kids: [
    "Interactive Science Museum",
    "Animation Studio Tour",
    "Aquarium Visit",
    "Theme Park Day Pass",
    "Kids Playground Park",
    "Toy Museum Experience",
    "Animal Cafe Visit",
    "Character Theme Cafe",
    "Children's Workshop",
    "Gaming Center",
  ],
  Relax: [
    "Traditional Onsen Bath",
    "Spa & Massage",
    "Rooftop Garden Lounge",
    "Cat Cafe Experience",
    "Quiet Temple Garden",
    "Meditation Session",
    "Foot Massage & Reflexology",
    "Quiet Bookstore Cafe",
    "Park Bench Reading Spot",
    "Riverside Relaxation",
  ],
  Walk: [
    "Historic Neighborhood Walk",
    "Architecture Photo Tour",
    "Street Art Discovery",
    "Local Market Exploration",
    "Riverside Promenade",
    "Shopping District Stroll",
    "Temple & Shrine Route",
    "Underground Passage Tour",
    "Alleyway Discovery Walk",
    "Night Illumination Tour",
    "Seasonal Festival Walk",
  ],
  Other: [
    "Language Exchange Meetup",
    "Cooking Class Experience",
    "Photography Workshop",
    "Escape Room Challenge",
    "Virtual Reality Arcade",
    "Board Game Cafe",
    "Pottery Making Class",
    "Yoga Class in Park",
    "Bike Rental & Tour",
    "Local Guide Experience",
  ],
};

export function generateActivities(options: GenerateActivitiesOptions): Activity[] {
  const { count, scenario, seed } = options;
  const random = new SeededRandom(seed);
  const activities: Activity[] = [];

  for (let i = 0; i < count; i++) {
    activities.push(generateActivity(i, scenario, random));
  }

  return activities;
}

function generateActivity(
  index: number,
  scenario: ScenarioConfig,
  random: SeededRandom
): Activity {
  // Pick category based on scenario distribution
  const category = random.weightedPick(
    scenario.categoryDistribution.map((cd) => ({
      item: cd.category as ActivityCategory,
      weight: cd.weight,
    }))
  );

  // Pick area based on scenario
  const area = pickArea(
    scenario.areas.map((a) => ({ area: a, weight: 1 })),
    random
  );

  // Pick title
  const categoryTitles = ACTIVITY_TITLES[category] || ACTIVITY_TITLES.Other;
  const baseTitle = random.pick(categoryTitles);
  const title = `${baseTitle} in ${area}`;

  // Pick price range
  const priceRangeBucket = random.weightedPick([
    { item: "Free" as PriceRangeBucket, weight: scenario.priceDistribution.Free },
    { item: "¥" as PriceRangeBucket, weight: scenario.priceDistribution["¥"] },
    { item: "¥¥" as PriceRangeBucket, weight: scenario.priceDistribution["¥¥"] },
    { item: "¥¥¥" as PriceRangeBucket, weight: scenario.priceDistribution["¥¥¥"] },
  ]);

  // Pick duration
  const typicalDurationMinutes = random.pick(DURATION_BUCKETS as unknown as number[]);

  // Pick tags
  const numTags = random.randomInt(2, 5);
  const tags = random.pickMultiple(COMMON_TAGS, numTags);

  // Pick languages
  const numLanguages = random.randomInt(2, 4);
  const languagesSupported = random.pickMultiple(COMMON_LANGUAGES, numLanguages);
  // Ensure English and Japanese are always included
  if (!languagesSupported.includes("en")) {
    languagesSupported.unshift("en");
  }
  if (!languagesSupported.includes("ja")) {
    languagesSupported.splice(1, 0, "ja");
  }

  // Generate description
  const shortDescription = generateDescription(category, area, random);

  return {
    id: `activity_${scenario.id}_${index + 1}`,
    partnerId: scenario.partnerId,
    title,
    shortDescription,
    category,
    area,
    typicalDurationMinutes,
    priceRangeBucket,
    tags,
    languagesSupported,
  };
}

function generateDescription(
  category: ActivityCategory,
  area: string,
  random: SeededRandom
): string {
  const templates: Record<ActivityCategory, string[]> = {
    Food: [
      `Enjoy authentic Japanese cuisine in the heart of ${area}. Perfect for food lovers.`,
      `Discover local flavors and traditional dishes. A must-try culinary experience.`,
      `Taste the best of ${area}'s food scene with expert guides.`,
      `Fresh ingredients, authentic preparation, unforgettable taste.`,
    ],
    Nightlife: [
      `Experience ${area}'s vibrant nightlife scene. Great atmosphere and drinks.`,
      `Enjoy evening entertainment in one of Tokyo's hottest spots.`,
      `Perfect way to end your day with music, drinks, and good vibes.`,
      `Join locals and travelers for an unforgettable night out.`,
    ],
    Culture: [
      `Immerse yourself in Japanese culture and traditions in ${area}.`,
      `Learn about Tokyo's rich history and cultural heritage.`,
      `Experience authentic Japanese arts and crafts firsthand.`,
      `Connect with Japan's cultural roots through this unique experience.`,
    ],
    Shopping: [
      `Shop till you drop in ${area}'s best stores and boutiques.`,
      `Find unique souvenirs, fashion, and local products.`,
      `Discover hidden gems and popular brands in Tokyo's shopping districts.`,
      `Perfect for finding that special something to take home.`,
    ],
    Nature: [
      `Escape the city bustle and enjoy nature in ${area}.`,
      `Beautiful scenery and peaceful atmosphere await you.`,
      `Connect with nature without leaving Tokyo.`,
      `Perfect spot for relaxation and photography.`,
    ],
    Kids: [
      `Family-friendly fun for kids of all ages in ${area}.`,
      `Keep the little ones entertained with interactive experiences.`,
      `Educational and fun activities for children.`,
      `Create lasting family memories together.`,
    ],
    Relax: [
      `Unwind and recharge at this peaceful ${area} location.`,
      `Take a break from sightseeing and treat yourself.`,
      `Relaxation and comfort in the heart of Tokyo.`,
      `Perfect for tired travelers needing a rest.`,
    ],
    Walk: [
      `Explore ${area} on foot and discover hidden gems.`,
      `Walking tour showcasing the best of the neighborhood.`,
      `See Tokyo from a local's perspective on this stroll.`,
      `Comfortable pace, interesting sights, perfect for all levels.`,
    ],
    Other: [
      `Unique experience you won't find anywhere else in ${area}.`,
      `Something different for adventurous travelers.`,
      `Make your Tokyo trip memorable with this special activity.`,
      `Popular with both locals and visitors alike.`,
    ],
  };

  const categoryTemplates = templates[category];
  return random.pick(categoryTemplates);
}
