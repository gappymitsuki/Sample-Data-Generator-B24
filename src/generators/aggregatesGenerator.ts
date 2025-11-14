/**
 * Aggregates generator - compute analytics from event logs
 */

import type { GapTimeEvent, Aggregates, Channel } from "../lib/eventTypes.js";

export function generateAggregates(events: GapTimeEvent[]): Aggregates {
  // Count events by type
  const qrScans = events.filter((e) => e.eventType === "qr_scan");
  const views = events.filter((e) => e.eventType === "activity_view");
  const saves = events.filter((e) => e.eventType === "activity_save");
  const bookingStarts = events.filter((e) => e.eventType === "booking_start");
  const bookings = events.filter((e) => e.eventType === "booking_complete");

  // Calculate conversion rates
  const scanToViewRate = qrScans.length > 0 ? views.length / qrScans.length : 0;
  const viewToSaveRate = views.length > 0 ? saves.length / views.length : 0;
  const saveToBookingRate = saves.length > 0 ? bookings.length / saves.length : 0;
  const scanToBookingRate = qrScans.length > 0 ? bookings.length / qrScans.length : 0;

  // Aggregate by nationality
  const byNationality = aggregateByField(
    events,
    "nationality",
    qrScans,
    views,
    saves,
    bookings
  ) as Array<{
    nationality: string;
    qrScans: number;
    views: number;
    saves: number;
    bookings: number;
    conversionRate: number;
  }>;

  // Aggregate by area
  const byArea = aggregateByField(events, "area", qrScans, views, saves, bookings) as Array<{
    area: string;
    qrScans: number;
    views: number;
    saves: number;
    bookings: number;
    conversionRate: number;
  }>;

  // Aggregate by hour
  const byHour = aggregateByHour(qrScans, views, saves, bookings);

  // Aggregate by channel
  const byChannel = aggregateByChannel(qrScans, views, bookings);

  return {
    summary: {
      totalEvents: events.length,
      totalQrScans: qrScans.length,
      totalActivityViews: views.length,
      totalSaves: saves.length,
      totalBookingStarts: bookingStarts.length,
      totalBookings: bookings.length,
      scanToViewRate: Math.round(scanToViewRate * 100) / 100,
      viewToSaveRate: Math.round(viewToSaveRate * 100) / 100,
      saveToBookingRate: Math.round(saveToBookingRate * 100) / 100,
      scanToBookingRate: Math.round(scanToBookingRate * 100) / 100,
    },
    byNationality,
    byArea,
    byHour,
    byChannel,
  };
}

function aggregateByField(
  allEvents: GapTimeEvent[],
  field: keyof GapTimeEvent,
  qrScans: GapTimeEvent[],
  views: GapTimeEvent[],
  saves: GapTimeEvent[],
  bookings: GapTimeEvent[]
): Array<{
  [key: string]: any;
  qrScans: number;
  views: number;
  saves: number;
  bookings: number;
  conversionRate: number;
}> {
  const fieldValues = new Set(allEvents.map((e) => e[field]).filter(Boolean));
  const result: any[] = [];

  for (const value of fieldValues) {
    const fieldQrScans = qrScans.filter((e) => e[field] === value).length;
    const fieldViews = views.filter((e) => e[field] === value).length;
    const fieldSaves = saves.filter((e) => e[field] === value).length;
    const fieldBookings = bookings.filter((e) => e[field] === value).length;
    const conversionRate =
      fieldQrScans > 0 ? Math.round((fieldBookings / fieldQrScans) * 10000) / 100 : 0;

    const entry: any = {
      qrScans: fieldQrScans,
      views: fieldViews,
      saves: fieldSaves,
      bookings: fieldBookings,
      conversionRate,
    };
    entry[field] = value;

    result.push(entry);
  }

  // Sort by bookings descending
  result.sort((a, b) => b.bookings - a.bookings);

  return result;
}

function aggregateByHour(
  qrScans: GapTimeEvent[],
  views: GapTimeEvent[],
  saves: GapTimeEvent[],
  bookings: GapTimeEvent[]
): Array<{
  hour: string;
  qrScans: number;
  views: number;
  saves: number;
  bookings: number;
}> {
  const hourMap = new Map<string, any>();

  // Initialize all hours
  for (let h = 0; h < 24; h++) {
    const hour = String(h).padStart(2, "0");
    hourMap.set(hour, {
      hour: `${hour}:00`,
      qrScans: 0,
      views: 0,
      saves: 0,
      bookings: 0,
    });
  }

  // Count events by hour
  const addToHour = (events: GapTimeEvent[], field: string) => {
    for (const event of events) {
      const date = new Date(event.occurredAt);
      const hour = String(date.getHours()).padStart(2, "0");
      const entry = hourMap.get(hour);
      if (entry) {
        entry[field]++;
      }
    }
  };

  addToHour(qrScans, "qrScans");
  addToHour(views, "views");
  addToHour(saves, "saves");
  addToHour(bookings, "bookings");

  return Array.from(hourMap.values());
}

function aggregateByChannel(
  qrScans: GapTimeEvent[],
  views: GapTimeEvent[],
  bookings: GapTimeEvent[]
): Array<{
  channel: Channel;
  qrScans: number;
  views: number;
  bookings: number;
}> {
  const channels = new Set<Channel>(qrScans.map((e: GapTimeEvent) => e.channel));
  const result: any[] = [];

  for (const channel of channels) {
    result.push({
      channel,
      qrScans: qrScans.filter((e) => e.channel === channel).length,
      views: views.filter((e) => e.channel === channel).length,
      bookings: bookings.filter((e) => e.channel === channel).length,
    });
  }

  // Sort by bookings descending
  result.sort((a, b) => b.bookings - a.bookings);

  return result;
}
