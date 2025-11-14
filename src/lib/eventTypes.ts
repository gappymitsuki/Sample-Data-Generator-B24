/**
 * Event type definitions for Gap-time Event Log Schema
 * Aligned with Gappy's event tracking requirements
 */

export type EventType =
  | "qr_scan"
  | "activity_view"
  | "activity_save"
  | "booking_start"
  | "booking_complete";

export type Channel = "web" | "mobile" | "kiosk" | "qr_landing";

export interface GapTimeEvent {
  eventId: string;
  eventType: EventType;
  occurredAt: string; // ISO datetime with TZ, e.g. 2025-03-01T10:45:12+09:00
  nationality: string; // ISO country code, e.g. "US", "AU", "FR"
  area: string; // e.g. "Shibuya"
  activityId?: string; // for view/save/booking events
  gapTimeSlotMinutes?: number; // 30, 60, 90, etc.
  partnerId: string; // scenario-specific
  channel: Channel;
  qrPlacement?: string; // for qr_scan events, e.g. "hotel_lobby", "concierge_desk"
  bookingFlowId?: string; // for booking_start/complete linking
  sessionId?: string; // to group events from same user session
  priceJpy?: number; // for booking_complete events
}

export const EVENT_TYPES: EventType[] = [
  "qr_scan",
  "activity_view",
  "activity_save",
  "booking_start",
  "booking_complete",
];

export const CHANNELS: Channel[] = ["web", "mobile", "kiosk", "qr_landing"];

export const QR_PLACEMENTS = [
  "hotel_lobby",
  "concierge_desk",
  "elevator",
  "guest_room",
  "restaurant",
  "info_center_entrance",
  "info_center_desk",
  "mall_entrance",
  "mall_food_court",
  "station_platform",
  "station_exit",
  "tourist_map_stand",
];

export interface EventFunnel {
  sessionId: string;
  nationality: string;
  area: string;
  startTime: Date;
  qrScan: GapTimeEvent;
  views: GapTimeEvent[];
  saves: GapTimeEvent[];
  bookingStart?: GapTimeEvent;
  bookingComplete?: GapTimeEvent;
}

export interface Aggregates {
  summary: {
    totalEvents: number;
    totalQrScans: number;
    totalActivityViews: number;
    totalSaves: number;
    totalBookingStarts: number;
    totalBookings: number;
    scanToViewRate: number;
    viewToSaveRate: number;
    saveToBookingRate: number;
    scanToBookingRate: number;
  };
  byNationality: Array<{
    nationality: string;
    qrScans: number;
    views: number;
    saves: number;
    bookings: number;
    conversionRate: number;
  }>;
  byArea: Array<{
    area: string;
    qrScans: number;
    views: number;
    saves: number;
    bookings: number;
    conversionRate: number;
  }>;
  byHour: Array<{
    hour: string;
    qrScans: number;
    views: number;
    saves: number;
    bookings: number;
  }>;
  byChannel: Array<{
    channel: Channel;
    qrScans: number;
    views: number;
    bookings: number;
  }>;
}
