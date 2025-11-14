/**
 * Export all scenario configurations
 */

import { hotelShibuya } from "./hotelShibuya.js";
import { dmoTokyo } from "./dmoTokyo.js";
import { mallShibuya } from "./mallShibuya.js";
import { infoCenterShibuya } from "./infoCenterShibuya.js";
import type { ScenarioConfig } from "../lib/scenarioTypes.js";

export const SCENARIOS: Record<string, ScenarioConfig> = {
  hotel_shibuya: hotelShibuya,
  dmo_tokyo: dmoTokyo,
  mall_shibuya: mallShibuya,
  info_center_shibuya: infoCenterShibuya,
};

export const SCENARIO_IDS = Object.keys(SCENARIOS);

export function getScenario(id: string): ScenarioConfig {
  const scenario = SCENARIOS[id];
  if (!scenario) {
    throw new Error(
      `Unknown scenario: ${id}. Available scenarios: ${SCENARIO_IDS.join(", ")}`
    );
  }
  return scenario;
}

export function listScenarios(): ScenarioConfig[] {
  return Object.values(SCENARIOS);
}

export { hotelShibuya, dmoTokyo, mallShibuya, infoCenterShibuya };
