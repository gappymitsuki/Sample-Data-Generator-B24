/**
 * Events generator - generates realistic Gap-time event logs with conversion funnels
 */

import { SeededRandom } from "../lib/random.js";
import type { GapTimeEvent, Channel } from "../lib/eventTypes.js";
import type { ScenarioConfig } from "../lib/scenarioTypes.js";
import {
  generateDateTime,
  generateDateRange,
  formatTokyoDateTime,
  addMinutes,
  pickGapTimeDuration,
} from "../lib/timeDistributions.js";
import { pickNationality } from "../lib/nationalityDistributions.js";
import { pickArea } from "../lib/areaDistributions.js";

interface GenerateEventsOptions {
  count: number;
  scenario: ScenarioConfig;
  seed?: string;
  from?: string | Date;
  to?: string | Date;
}

export function generateEvents(options: GenerateEventsOptions): GapTimeEvent[] {
  const { count, scenario, seed, from, to } = options;
  const random = new SeededRandom(seed);

  // Set up date range
  const dateRange = from && to
    ? generateDateRange(from, to)
    : {
        start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        end: new Date(),
      };

  const events: GapTimeEvent[] = [];
  let eventIdCounter = 1;

  // Generate event funnels
  for (let i = 0; i < count; i++) {
    const funnel = generateEventFunnel(
      eventIdCounter,
      scenario,
      dateRange.start,
      dateRange.end,
      random
    );

    events.push(...funnel);
    eventIdCounter += funnel.length;
  }

  // Sort events by time
  events.sort((a, b) => a.occurredAt.localeCompare(b.occurredAt));

  return events;
}

function generateEventFunnel(
  startId: number,
  scenario: ScenarioConfig,
  dateStart: Date,
  dateEnd: Date,
  random: SeededRandom
): GapTimeEvent[] {
  const events: GapTimeEvent[] = [];
  let currentId = startId;

  // Generate session context
  const sessionId = `session_${random.shortId(12)}`;
  const bookingFlowId = `booking_${random.shortId(10)}`;
  const nationality = pickNationality(scenario.nationalityDistribution, random);
  const area = pickArea(
    scenario.areas.map((a) => ({ area: a, weight: 1 })),
    random
  );
  const gapTimeSlotMinutes = pickGapTimeDuration(random);

  // Pick channel based on scenario distribution
  const channel = random.weightedPick([
    { item: "qr_landing" as Channel, weight: scenario.channelDistribution.qr_landing },
    { item: "mobile" as Channel, weight: scenario.channelDistribution.mobile },
    { item: "web" as Channel, weight: scenario.channelDistribution.web },
    { item: "kiosk" as Channel, weight: scenario.channelDistribution.kiosk },
  ]);

  // Generate base timestamp
  const baseTime = generateDateTime(
    random.randomDate(dateStart, dateEnd),
    scenario.timeOfDayDistribution,
    random
  );

  // 1. QR Scan (always happens)
  const qrPlacement = random.pick(scenario.qrPlacements);
  const qrScan: GapTimeEvent = {
    eventId: `event_${currentId++}`,
    eventType: "qr_scan",
    occurredAt: formatTokyoDateTime(baseTime),
    nationality,
    area,
    gapTimeSlotMinutes,
    partnerId: scenario.partnerId,
    channel,
    qrPlacement,
    sessionId,
  };
  events.push(qrScan);

  // 2. Activity View (based on qrToView rate)
  if (random.chance(scenario.funnelRates.qrToView)) {
    const numViews = random.randomInt(1, 4); // 1-4 views per scan
    let lastViewTime = baseTime;

    for (let v = 0; v < numViews; v++) {
      // Views happen 10 seconds to 3 minutes after scan/previous view
      const viewTime = addMinutes(lastViewTime, random.random() * 3);
      const activityId = `activity_${scenario.id}_${random.randomInt(1, 100)}`;

      const view: GapTimeEvent = {
        eventId: `event_${currentId++}`,
        eventType: "activity_view",
        occurredAt: formatTokyoDateTime(viewTime),
        nationality,
        area,
        activityId,
        gapTimeSlotMinutes,
        partnerId: scenario.partnerId,
        channel,
        sessionId,
      };
      events.push(view);
      lastViewTime = viewTime;

      // 3. Activity Save (based on viewToSave rate)
      if (random.chance(scenario.funnelRates.viewToSave)) {
        // Save happens 30 seconds to 2 minutes after view
        const saveTime = addMinutes(viewTime, 0.5 + random.random() * 1.5);

        const save: GapTimeEvent = {
          eventId: `event_${currentId++}`,
          eventType: "activity_save",
          occurredAt: formatTokyoDateTime(saveTime),
          nationality,
          area,
          activityId,
          gapTimeSlotMinutes,
          partnerId: scenario.partnerId,
          channel,
          sessionId,
        };
        events.push(save);

        // 4. Booking Start (based on saveToBookingStart rate)
        if (random.chance(scenario.funnelRates.saveToBookingStart)) {
          // Booking starts 1-10 minutes after save
          const bookingStartTime = addMinutes(saveTime, 1 + random.random() * 9);

          const bookingStart: GapTimeEvent = {
            eventId: `event_${currentId++}`,
            eventType: "booking_start",
            occurredAt: formatTokyoDateTime(bookingStartTime),
            nationality,
            area,
            activityId,
            gapTimeSlotMinutes,
            partnerId: scenario.partnerId,
            channel,
            sessionId,
            bookingFlowId,
          };
          events.push(bookingStart);

          // 5. Booking Complete (based on bookingStartToComplete rate)
          if (random.chance(scenario.funnelRates.bookingStartToComplete)) {
            // Booking completes 1-5 minutes after start
            const bookingCompleteTime = addMinutes(
              bookingStartTime,
              1 + random.random() * 4
            );

            // Generate realistic price based on gap time duration
            const priceJpy = generatePrice(gapTimeSlotMinutes, random);

            const bookingComplete: GapTimeEvent = {
              eventId: `event_${currentId++}`,
              eventType: "booking_complete",
              occurredAt: formatTokyoDateTime(bookingCompleteTime),
              nationality,
              area,
              activityId,
              gapTimeSlotMinutes,
              partnerId: scenario.partnerId,
              channel,
              sessionId,
              bookingFlowId,
              priceJpy,
            };
            events.push(bookingComplete);
          }
        }
      }
    }
  }

  return events;
}

function generatePrice(durationMinutes: number, random: SeededRandom): number {
  // Base price on duration with some randomness
  const basePrice = durationMinutes * random.randomInt(30, 80);

  // Round to nearest 100 yen
  return Math.round(basePrice / 100) * 100;
}
