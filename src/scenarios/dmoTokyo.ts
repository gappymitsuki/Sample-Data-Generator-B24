/**
 * DMO Tokyo scenario configuration
 * Tokyo Destination Marketing Organization partnership
 * Broader coverage across Tokyo, diverse traveler mix
 */

import type { ScenarioConfig } from "../lib/scenarioTypes.js";
import { DMO_TOKYO_NATIONALITIES } from "../lib/nationalityDistributions.js";

export const dmoTokyo: ScenarioConfig = {
  id: "dmo_tokyo",
  label: "DMO Tokyo",
  description:
    "Tokyo DMO partnership with comprehensive Tokyo coverage. QR codes at major tourist sites and stations.",
  partnerId: "partner_dmo_tokyo_001",

  areas: [
    "Shibuya",
    "Shinjuku",
    "Asakusa",
    "Harajuku",
    "Ueno",
    "Ginza",
    "Akihabara",
    "Roppongi",
    "Odaiba",
    "Tokyo Station",
    "Omotesando",
    "Ikebukuro",
  ],

  nationalityDistribution: DMO_TOKYO_NATIONALITIES,

  timeOfDayDistribution: {
    morning: 0.20, // 20% - early temple visits, markets
    afternoon: 0.45, // 45% - main sightseeing hours (peak)
    evening: 0.25, // 25% - evening activities
    lateNight: 0.10, // 10% - late night
  },

  funnelRates: {
    qrToView: 0.55, // 55% scan -> view (moderate engagement)
    viewToSave: 0.25, // 25% view -> save
    saveToBookingStart: 0.15, // 15% save -> booking start
    bookingStartToComplete: 0.70, // 70% booking start -> complete
  },

  categoryDistribution: [
    { category: "Culture", weight: 25 },
    { category: "Food", weight: 25 },
    { category: "Walk", weight: 15 },
    { category: "Shopping", weight: 15 },
    { category: "Nature", weight: 8 },
    { category: "Nightlife", weight: 7 },
    { category: "Kids", weight: 3 },
    { category: "Other", weight: 2 },
  ],

  priceDistribution: {
    Free: 0.30, // More free activities (temples, parks)
    "¥": 0.35,
    "¥¥": 0.25,
    "¥¥¥": 0.10,
  },

  qrPlacements: [
    "station_platform",
    "station_exit",
    "tourist_map_stand",
    "temple_entrance",
    "park_entrance",
    "info_board",
  ],

  channelDistribution: {
    qr_landing: 0.50,
    mobile: 0.30,
    web: 0.15,
    kiosk: 0.05,
  },
};
