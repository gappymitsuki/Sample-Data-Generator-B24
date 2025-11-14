/**
 * Mall Shibuya scenario configuration
 * Shopping mall in Shibuya with high Asian traveler traffic
 */

import type { ScenarioConfig } from "../lib/scenarioTypes.js";
import { MALL_SHIBUYA_NATIONALITIES } from "../lib/nationalityDistributions.js";

export const mallShibuya: ScenarioConfig = {
  id: "mall_shibuya",
  label: "Mall Shibuya",
  description:
    "Shopping mall in Shibuya with high volume of Asian travelers. Focus on shopping and food.",
  partnerId: "partner_mall_shibuya_001",

  areas: ["Shibuya", "Harajuku", "Omotesando"],

  nationalityDistribution: MALL_SHIBUYA_NATIONALITIES,

  timeOfDayDistribution: {
    morning: 0.15, // 15% - early shoppers
    afternoon: 0.50, // 50% - peak shopping hours
    evening: 0.30, // 30% - dinner and evening shopping
    lateNight: 0.05, // 5% - late shoppers
  },

  funnelRates: {
    qrToView: 0.70, // 70% scan -> view (high engagement, captive audience)
    viewToSave: 0.35, // 35% view -> save
    saveToBookingStart: 0.22, // 22% save -> booking start
    bookingStartToComplete: 0.80, // 80% booking start -> complete
  },

  categoryDistribution: [
    { category: "Shopping", weight: 40 },
    { category: "Food", weight: 35 },
    { category: "Relax", weight: 10 },
    { category: "Kids", weight: 8 },
    { category: "Other", weight: 7 },
  ],

  priceDistribution: {
    Free: 0.05,
    "¥": 0.30,
    "¥¥": 0.45,
    "¥¥¥": 0.20,
  },

  qrPlacements: [
    "mall_entrance",
    "mall_food_court",
    "elevator",
    "info_desk",
    "rest_area",
    "parking_entrance",
  ],

  channelDistribution: {
    qr_landing: 0.70, // Very high QR usage
    kiosk: 0.15, // In-mall kiosks
    mobile: 0.10,
    web: 0.05,
  },
};
