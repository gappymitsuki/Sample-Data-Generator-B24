/**
 * Info Center Shibuya scenario configuration
 * Tourist information center with diverse international visitors
 */

import type { ScenarioConfig } from "../lib/scenarioTypes.js";
import { INFO_CENTER_NATIONALITIES } from "../lib/nationalityDistributions.js";

export const infoCenterShibuya: ScenarioConfig = {
  id: "info_center_shibuya",
  label: "Info Center Shibuya",
  description:
    "Tourist information center in Shibuya with very diverse international visitors seeking activity recommendations.",
  partnerId: "partner_info_center_shibuya_001",

  areas: [
    "Shibuya",
    "Asakusa",
    "Shinjuku",
    "Harajuku",
    "Ueno",
    "Ginza",
    "Akihabara",
    "Odaiba",
    "Roppongi",
  ],

  nationalityDistribution: INFO_CENTER_NATIONALITIES,

  timeOfDayDistribution: {
    morning: 0.30, // 30% - planning morning activities
    afternoon: 0.40, // 40% - peak hours (peak)
    evening: 0.20, // 20% - evening planning
    lateNight: 0.10, // 10% - late arrivals
  },

  funnelRates: {
    qrToView: 0.75, // 75% scan -> view (high intent, seeking info)
    viewToSave: 0.40, // 40% view -> save (high save rate)
    saveToBookingStart: 0.20, // 20% save -> booking start
    bookingStartToComplete: 0.65, // 65% booking start -> complete
  },

  categoryDistribution: [
    { category: "Culture", weight: 20 },
    { category: "Food", weight: 20 },
    { category: "Walk", weight: 15 },
    { category: "Shopping", weight: 15 },
    { category: "Nature", weight: 10 },
    { category: "Nightlife", weight: 10 },
    { category: "Kids", weight: 5 },
    { category: "Relax", weight: 3 },
    { category: "Other", weight: 2 },
  ],

  priceDistribution: {
    Free: 0.25,
    "¥": 0.35,
    "¥¥": 0.30,
    "¥¥¥": 0.10,
  },

  qrPlacements: [
    "info_center_entrance",
    "info_center_desk",
    "tourist_map_stand",
    "brochure_stand",
    "waiting_area",
  ],

  channelDistribution: {
    qr_landing: 0.55,
    kiosk: 0.20, // Info center kiosks
    mobile: 0.15,
    web: 0.10,
  },
};
