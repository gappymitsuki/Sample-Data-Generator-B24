/**
 * Scenario configuration types for different Gappy deployment contexts
 */

export interface NationalityWeight {
  code: string; // ISO country code
  weight: number; // relative weight for distribution
}

export interface TimeOfDayDistribution {
  morning: number; // 06:00-11:59
  afternoon: number; // 12:00-17:59
  evening: number; // 18:00-22:59
  lateNight: number; // 23:00-05:59
}

export interface FunnelRates {
  qrToView: number; // probability of viewing after QR scan
  viewToSave: number; // probability of saving after view
  saveToBookingStart: number; // probability of starting booking after save
  bookingStartToComplete: number; // probability of completing booking after start
}

export interface CategoryDistribution {
  category: string;
  weight: number;
}

export interface ScenarioConfig {
  id: string;
  label: string;
  description: string;
  partnerId: string;
  areas: string[];
  nationalityDistribution: NationalityWeight[];
  timeOfDayDistribution: TimeOfDayDistribution;
  funnelRates: FunnelRates;
  categoryDistribution: CategoryDistribution[];
  priceDistribution: {
    Free: number;
    "¥": number;
    "¥¥": number;
    "¥¥¥": number;
  };
  qrPlacements: string[];
  channelDistribution: {
    web: number;
    mobile: number;
    kiosk: number;
    qr_landing: number;
  };
}
