/**
 * Hotel Shibuya scenario configuration
 * High-end hotel in Shibuya area targeting Western travelers
 */

import type { ScenarioConfig } from "../lib/scenarioTypes.js";
import { HOTEL_SHIBUYA_NATIONALITIES } from "../lib/nationalityDistributions.js";

export const hotelShibuya: ScenarioConfig = {
  id: "hotel_shibuya",
  label: "Hotel Shibuya",
  description:
    "High-end hotel in Shibuya targeting Western travelers. QR codes in lobby, rooms, and concierge desk.",
  partnerId: "partner_hotel_shibuya_001",

  areas: ["Shibuya", "Harajuku", "Omotesando", "Shinjuku", "Ebisu", "Daikanyama"],

  nationalityDistribution: HOTEL_SHIBUYA_NATIONALITIES,

  timeOfDayDistribution: {
    morning: 0.25, // 25% - breakfast, morning walks
    afternoon: 0.30, // 30% - daytime activities
    evening: 0.35, // 35% - dinner, nightlife (peak)
    lateNight: 0.10, // 10% - late night activities
  },

  funnelRates: {
    qrToView: 0.65, // 65% scan -> view (good engagement)
    viewToSave: 0.30, // 30% view -> save
    saveToBookingStart: 0.18, // 18% save -> booking start
    bookingStartToComplete: 0.75, // 75% booking start -> complete
  },

  categoryDistribution: [
    { category: "Food", weight: 30 },
    { category: "Nightlife", weight: 20 },
    { category: "Culture", weight: 15 },
    { category: "Shopping", weight: 15 },
    { category: "Walk", weight: 10 },
    { category: "Relax", weight: 5 },
    { category: "Other", weight: 5 },
  ],

  priceDistribution: {
    Free: 0.15,
    "¥": 0.25,
    "¥¥": 0.40,
    "¥¥¥": 0.20,
  },

  qrPlacements: [
    "hotel_lobby",
    "concierge_desk",
    "elevator",
    "guest_room",
    "restaurant",
    "lounge",
  ],

  channelDistribution: {
    qr_landing: 0.60, // Most from QR codes
    mobile: 0.25,
    web: 0.10,
    kiosk: 0.05,
  },
};
