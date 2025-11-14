/**
 * Time distribution utilities for realistic time-of-day patterns
 */

import { SeededRandom } from "./random.js";
import type { TimeOfDayDistribution } from "./scenarioTypes.js";

export type TimeOfDay = "morning" | "afternoon" | "evening" | "lateNight";

export interface TimeSlot {
  hour: number;
  minute: number;
}

const TIME_OF_DAY_RANGES: Record<TimeOfDay, { start: number; end: number }> = {
  morning: { start: 6, end: 11 }, // 06:00-11:59
  afternoon: { start: 12, end: 17 }, // 12:00-17:59
  evening: { start: 18, end: 22 }, // 18:00-22:59
  lateNight: { start: 23, end: 5 }, // 23:00-05:59
};

/**
 * Pick a time of day based on distribution
 */
export function pickTimeOfDay(
  distribution: TimeOfDayDistribution,
  random: SeededRandom
): TimeOfDay {
  return random.weightedPick([
    { item: "morning" as TimeOfDay, weight: distribution.morning },
    { item: "afternoon" as TimeOfDay, weight: distribution.afternoon },
    { item: "evening" as TimeOfDay, weight: distribution.evening },
    { item: "lateNight" as TimeOfDay, weight: distribution.lateNight },
  ]);
}

/**
 * Generate a random time slot within a time of day
 */
export function generateTimeSlot(
  timeOfDay: TimeOfDay,
  random: SeededRandom
): TimeSlot {
  const range = TIME_OF_DAY_RANGES[timeOfDay];
  let hour: number;

  if (timeOfDay === "lateNight") {
    // Handle wrap-around for late night (23:00-05:59)
    const hourOptions = [23, 0, 1, 2, 3, 4, 5];
    hour = random.pick(hourOptions);
  } else {
    hour = random.randomInt(range.start, range.end);
  }

  const minute = random.randomInt(0, 59);

  return { hour, minute };
}

/**
 * Generate a random date with time based on distribution
 */
export function generateDateTime(
  baseDate: Date,
  distribution: TimeOfDayDistribution,
  random: SeededRandom
): Date {
  const timeOfDay = pickTimeOfDay(distribution, random);
  const timeSlot = generateTimeSlot(timeOfDay, random);

  const date = new Date(baseDate);
  date.setHours(timeSlot.hour, timeSlot.minute, random.randomInt(0, 59), 0);

  return date;
}

/**
 * Generate a date range for a given number of days
 */
export function generateDateRange(
  from: Date | string,
  to: Date | string
): { start: Date; end: Date } {
  const start = typeof from === "string" ? new Date(from) : from;
  const end = typeof to === "string" ? new Date(to) : to;

  if (start > end) {
    throw new Error(
      `Invalid date range: from (${start.toISOString()}) is after to (${end.toISOString()})`
    );
  }

  return { start, end };
}

/**
 * Pick a random date within a range
 */
export function randomDateInRange(
  start: Date,
  end: Date,
  random: SeededRandom
): Date {
  return random.randomDate(start, end);
}

/**
 * Format date to ISO 8601 with Tokyo timezone
 */
export function formatTokyoDateTime(date: Date): string {
  // Convert to JST (UTC+9)
  const jstOffset = 9 * 60; // minutes
  const utcTime = date.getTime() + date.getTimezoneOffset() * 60000;
  const jstTime = new Date(utcTime + jstOffset * 60000);

  const year = jstTime.getUTCFullYear();
  const month = String(jstTime.getUTCMonth() + 1).padStart(2, "0");
  const day = String(jstTime.getUTCDate()).padStart(2, "0");
  const hour = String(jstTime.getUTCHours()).padStart(2, "0");
  const minute = String(jstTime.getUTCMinutes()).padStart(2, "0");
  const second = String(jstTime.getUTCSeconds()).padStart(2, "0");

  return `${year}-${month}-${day}T${hour}:${minute}:${second}+09:00`;
}

/**
 * Add minutes to a date
 */
export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}

/**
 * Get realistic gap time durations
 */
export const GAP_TIME_DURATIONS = [15, 30, 45, 60, 90, 120, 180, 240] as const;

export function pickGapTimeDuration(random: SeededRandom): number {
  // Weight shorter durations more heavily
  return random.weightedPick([
    { item: 15, weight: 5 },
    { item: 30, weight: 20 },
    { item: 45, weight: 15 },
    { item: 60, weight: 25 },
    { item: 90, weight: 20 },
    { item: 120, weight: 10 },
    { item: 180, weight: 4 },
    { item: 240, weight: 1 },
  ]);
}
