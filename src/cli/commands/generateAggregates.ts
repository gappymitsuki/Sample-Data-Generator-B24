/**
 * CLI command: generate aggregates
 */

import { Command } from "commander";
import { generateAggregates } from "../../generators/aggregatesGenerator.js";
import { readNdjson, writeOutput, printSummary } from "../../lib/output.js";
import type { GapTimeEvent } from "../../lib/eventTypes.js";
import * as fs from "fs";

export function createGenerateAggregatesCommand(): Command {
  const command = new Command("aggregates");

  command
    .description("Generate aggregated analytics from event logs")
    .requiredOption("--input <path>", "Input NDJSON file path with events")
    .option("--output <path>", "Output file path (stdout if not specified)")
    .action(async (options) => {
      try {
        // Validate input file exists
        if (!fs.existsSync(options.input)) {
          console.error(`Error: Input file not found: ${options.input}`);
          process.exit(1);
        }

        console.log(`Reading events from: ${options.input}`);

        // Read events
        const events = readNdjson(options.input) as GapTimeEvent[];

        if (events.length === 0) {
          console.error("Error: Input file contains no events");
          process.exit(1);
        }

        console.log(`Processing ${events.length} events...`);

        // Generate aggregates
        const aggregates = generateAggregates(events);

        // Write output (always JSON for aggregates)
        await writeOutput([aggregates], "json", options.output);

        if (options.output) {
          printSummary(1, "json", options.output);
        }

        // Print summary to console
        console.log("\nAggregation Summary:");
        console.log("=".repeat(50));
        console.log(`Total Events: ${aggregates.summary.totalEvents}`);
        console.log(`QR Scans: ${aggregates.summary.totalQrScans}`);
        console.log(`Activity Views: ${aggregates.summary.totalActivityViews}`);
        console.log(`Saves: ${aggregates.summary.totalSaves}`);
        console.log(`Bookings: ${aggregates.summary.totalBookings}`);
        console.log(`Scan → View Rate: ${(aggregates.summary.scanToViewRate * 100).toFixed(1)}%`);
        console.log(`View → Save Rate: ${(aggregates.summary.viewToSaveRate * 100).toFixed(1)}%`);
        console.log(`Save → Booking Rate: ${(aggregates.summary.saveToBookingRate * 100).toFixed(1)}%`);
        console.log(`Scan → Booking Rate: ${(aggregates.summary.scanToBookingRate * 100).toFixed(1)}%`);
        console.log("=".repeat(50));
      } catch (error) {
        if (error instanceof Error) {
          console.error(`Error: ${error.message}`);
        } else {
          console.error("An unknown error occurred");
        }
        process.exit(1);
      }
    });

  return command;
}
