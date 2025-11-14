/**
 * CLI command: generate events
 */

import { Command } from "commander";
import { getScenario, SCENARIO_IDS } from "../../scenarios/index.js";
import { generateEvents } from "../../generators/eventsGenerator.js";
import { writeOutput, parseFormatFromPath, printSummary } from "../../lib/output.js";
import type { OutputFormat } from "../../lib/output.js";

export function createGenerateEventsCommand(): Command {
  const command = new Command("events");

  command
    .description("Generate realistic Gap-time event logs with conversion funnels")
    .requiredOption("--scenario <id>", `Scenario ID (${SCENARIO_IDS.join(", ")})`)
    .requiredOption("--count <number>", "Number of event funnels to generate", parseInt)
    .option("--seed <string>", "Random seed for reproducible generation")
    .option("--from <date>", "Start date (YYYY-MM-DD)")
    .option("--to <date>", "End date (YYYY-MM-DD)")
    .option("--output <path>", "Output file path (stdout if not specified)")
    .option(
      "--format <format>",
      "Output format: json, ndjson (auto-detected from output path if not specified)",
      "ndjson"
    )
    .action(async (options) => {
      try {
        // Validate inputs
        if (options.count <= 0) {
          console.error("Error: count must be greater than 0");
          process.exit(1);
        }

        const scenario = getScenario(options.scenario);

        // Validate date range
        if (options.from && options.to) {
          const from = new Date(options.from);
          const to = new Date(options.to);
          if (isNaN(from.getTime()) || isNaN(to.getTime())) {
            console.error("Error: Invalid date format. Use YYYY-MM-DD");
            process.exit(1);
          }
          if (from > to) {
            console.error("Error: from date must be before to date");
            process.exit(1);
          }
        }

        // Determine format
        let format: OutputFormat = options.format;
        if (options.output && !options.format) {
          format = parseFormatFromPath(options.output);
        }

        console.log(
          `Generating ${options.count} event funnels for scenario: ${scenario.label}`
        );
        if (options.seed) {
          console.log(`Using seed: ${options.seed}`);
        }
        if (options.from && options.to) {
          console.log(`Date range: ${options.from} to ${options.to}`);
        }

        // Generate events
        const events = generateEvents({
          count: options.count,
          scenario,
          seed: options.seed,
          from: options.from,
          to: options.to,
        });

        // Write output
        await writeOutput(events, format, options.output);

        if (options.output) {
          printSummary(events.length, format, options.output);
          console.log(`Note: Generated ${options.count} funnels, resulting in ${events.length} total events`);
        }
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
