/**
 * Seeded random number generation utilities
 * Uses seedrandom for deterministic generation
 */

import seedrandom from "seedrandom";

export class SeededRandom {
  private rng: seedrandom.PRNG;

  constructor(seed?: string) {
    this.rng = seedrandom(seed);
  }

  /**
   * Generate random number between 0 (inclusive) and 1 (exclusive)
   */
  random(): number {
    return this.rng();
  }

  /**
   * Generate random integer between min (inclusive) and max (inclusive)
   */
  randomInt(min: number, max: number): number {
    return Math.floor(this.random() * (max - min + 1)) + min;
  }

  /**
   * Pick a random element from an array
   */
  pick<T>(array: T[]): T {
    return array[this.randomInt(0, array.length - 1)];
  }

  /**
   * Pick multiple random elements from an array (without replacement)
   */
  pickMultiple<T>(array: T[], count: number): T[] {
    const shuffled = [...array].sort(() => this.random() - 0.5);
    return shuffled.slice(0, Math.min(count, array.length));
  }

  /**
   * Weighted random selection
   * weights should be an array of {item, weight} objects
   */
  weightedPick<T>(items: Array<{ item: T; weight: number }>): T {
    const totalWeight = items.reduce((sum, { weight }) => sum + weight, 0);
    let random = this.random() * totalWeight;

    for (const { item, weight } of items) {
      random -= weight;
      if (random <= 0) {
        return item;
      }
    }

    return items[items.length - 1].item;
  }

  /**
   * Return true with given probability (0-1)
   */
  chance(probability: number): boolean {
    return this.random() < probability;
  }

  /**
   * Generate a random date between start and end
   */
  randomDate(start: Date, end: Date): Date {
    const startTime = start.getTime();
    const endTime = end.getTime();
    const randomTime = startTime + this.random() * (endTime - startTime);
    return new Date(randomTime);
  }

  /**
   * Generate a Gaussian (normal) distributed random number
   * Using Box-Muller transform
   */
  gaussian(mean: number = 0, stdDev: number = 1): number {
    const u1 = this.random();
    const u2 = this.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return z0 * stdDev + mean;
  }

  /**
   * Generate UUID-like string (not cryptographically secure, for sample data only)
   */
  uuid(): string {
    const chars = "0123456789abcdef";
    let uuid = "";
    for (let i = 0; i < 36; i++) {
      if (i === 8 || i === 13 || i === 18 || i === 23) {
        uuid += "-";
      } else if (i === 14) {
        uuid += "4";
      } else if (i === 19) {
        uuid += chars[this.randomInt(8, 11)];
      } else {
        uuid += chars[this.randomInt(0, 15)];
      }
    }
    return uuid;
  }

  /**
   * Generate a short alphanumeric ID
   */
  shortId(length: number = 8): string {
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let id = "";
    for (let i = 0; i < length; i++) {
      id += chars[this.randomInt(0, chars.length - 1)];
    }
    return id;
  }
}

/**
 * Global random instance for convenience
 */
let globalRandom: SeededRandom | null = null;

export function initGlobalRandom(seed?: string): void {
  globalRandom = new SeededRandom(seed);
}

export function getGlobalRandom(): SeededRandom {
  if (!globalRandom) {
    globalRandom = new SeededRandom();
  }
  return globalRandom;
}
