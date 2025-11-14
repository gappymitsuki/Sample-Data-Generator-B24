/**
 * CLI command: generate activities
 */

import { Command } from "commander";
import { getScenario, SCENARIO_IDS } from "../../scenarios/index.js";
import { generateActivities } from "../../generators/activitiesGenerator.js";
import { writeOutput, parseFormatFromPath, printSummary } from "../../lib/output.js";
import type { OutputFormat } from "../../lib/output.js";

export function createGenerateActivitiesCommand(): Command {
  const command = new Command("activities");

  command
    .description("Generate realistic Gappy activities")
    .requiredOption("--scenario <id>", `Scenario ID (${SCENARIO_IDS.join(", ")})`)
    .requiredOption("--count <number>", "Number of activities to generate", parseInt)
    .option("--seed <string>", "Random seed for reproducible generation")
    .option("--output <path>", "Output file path (stdout if not specified)")
    .option(
      "--format <format>",
      "Output format: json, ndjson, csv (auto-detected from output path if not specified)",
      "json"
    )
    .action(async (options) => {
      try {
        // Validate inputs
        if (options.count <= 0) {
          console.error("Error: count must be greater than 0");
          process.exit(1);
        }

        const scenario = getScenario(options.scenario);

        // Determine format
        let format: OutputFormat = options.format;
        if (options.output && !options.format) {
          format = parseFormatFromPath(options.output);
        }

        console.log(`Generating ${options.count} activities for scenario: ${scenario.label}`);
        if (options.seed) {
          console.log(`Using seed: ${options.seed}`);
        }

        // Generate activities
        const activities = generateActivities({
          count: options.count,
          scenario,
          seed: options.seed,
        });

        // Write output
        await writeOutput(activities, format, options.output);

        if (options.output) {
          printSummary(activities.length, format, options.output);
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
