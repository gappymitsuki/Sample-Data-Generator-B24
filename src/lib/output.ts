/**
 * Output formatting utilities for JSON, NDJSON, and CSV
 */

import * as fs from "fs";
import * as path from "path";

export type OutputFormat = "json" | "ndjson" | "csv";

/**
 * Write data to file or stdout
 */
export async function writeOutput(
  data: any[],
  format: OutputFormat,
  outputPath?: string
): Promise<void> {
  const content = formatOutput(data, format);

  if (outputPath) {
    // Ensure directory exists
    const dir = path.dirname(outputPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(outputPath, content, "utf-8");
    console.log(`✓ Wrote ${data.length} records to ${outputPath}`);
  } else {
    // Write to stdout
    process.stdout.write(content);
  }
}

/**
 * Format data according to output format
 */
export function formatOutput(data: any[], format: OutputFormat): string {
  switch (format) {
    case "json":
      return JSON.stringify(data, null, 2) + "\n";

    case "ndjson":
      return data.map((item) => JSON.stringify(item)).join("\n") + "\n";

    case "csv":
      return formatCsv(data);

    default:
      throw new Error(`Unsupported output format: ${format}`);
  }
}

/**
 * Format data as CSV
 * Assumes all objects have the same keys
 */
export function formatCsv(data: any[]): string {
  if (data.length === 0) {
    return "";
  }

  const keys = Object.keys(data[0]);
  const header = keys.join(",");

  const rows = data.map((item) => {
    return keys
      .map((key) => {
        const value = item[key];
        if (value === null || value === undefined) {
          return "";
        }
        // Escape quotes and wrap in quotes if contains comma or quote
        const str = String(value);
        if (str.includes(",") || str.includes('"') || str.includes("\n")) {
          return `"${str.replace(/"/g, '""')}"`;
        }
        return str;
      })
      .join(",");
  });

  return [header, ...rows].join("\n") + "\n";
}

/**
 * Read NDJSON file
 */
export function readNdjson(filePath: string): any[] {
  const content = fs.readFileSync(filePath, "utf-8");
  return content
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => JSON.parse(line));
}

/**
 * Parse output format from file extension
 */
export function parseFormatFromPath(filePath: string): OutputFormat {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case ".ndjson":
    case ".jsonl":
      return "ndjson";
    case ".csv":
      return "csv";
    case ".json":
    default:
      return "json";
  }
}

/**
 * Validate output path
 */
export function validateOutputPath(outputPath: string): void {
  const dir = path.dirname(outputPath);
  const resolvedDir = path.resolve(dir);

  // Check if parent directory is writable (if it exists)
  if (fs.existsSync(resolvedDir)) {
    try {
      fs.accessSync(resolvedDir, fs.constants.W_OK);
    } catch (err) {
      throw new Error(`Output directory is not writable: ${resolvedDir}`);
    }
  }
}

/**
 * Print summary statistics
 */
export function printSummary(
  recordCount: number,
  format: OutputFormat,
  outputPath?: string
): void {
  console.log(`\n${"=".repeat(50)}`);
  console.log(`Generation Summary:`);
  console.log(`${"=".repeat(50)}`);
  console.log(`Records generated: ${recordCount}`);
  console.log(`Output format: ${format}`);
  if (outputPath) {
    console.log(`Output file: ${outputPath}`);
  } else {
    console.log(`Output: stdout`);
  }
  console.log(`${"=".repeat(50)}\n`);
}
