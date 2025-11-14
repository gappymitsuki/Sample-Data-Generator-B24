#!/usr/bin/env node

/**
 * Gappy Sample Data Generator CLI
 * Main entry point
 */

import { Command } from "commander";
import { createGenerateActivitiesCommand } from "./commands/generateActivities.js";
import { createGenerateEventsCommand } from "./commands/generateEvents.js";
import { createGenerateAggregatesCommand } from "./commands/generateAggregates.js";
import { listScenarios } from "../scenarios/index.js";

const program = new Command();

program
  .name("gappy-sample-data-generator")
  .description("Generate realistic mock Gappy data for demos, QA, and analytics")
  .version("1.0.0");

// Add commands
program.addCommand(createGenerateActivitiesCommand());
program.addCommand(createGenerateEventsCommand());
program.addCommand(createGenerateAggregatesCommand());

// Add scenarios list command
program
  .command("scenarios")
  .description("List available scenario profiles")
  .action(() => {
    console.log("\nAvailable Scenarios:");
    console.log("=".repeat(80));

    const scenarios = listScenarios();
    for (const scenario of scenarios) {
      console.log(`\n${scenario.label} (${scenario.id})`);
      console.log(`  ${scenario.description}`);
      console.log(`  Areas: ${scenario.areas.join(", ")}`);
      console.log(`  Partner ID: ${scenario.partnerId}`);
    }

    console.log("\n" + "=".repeat(80));
    console.log("\nExample usage:");
    console.log(
      "  gappy-sample-data-generator events --scenario hotel_shibuya --count 1000 --output events.ndjson"
    );
    console.log("");
  });

// Parse and execute
program.parse();
