# Installation & CLI Usage

## Installation

### Prerequisites

- **Node.js**: Version 18.0.0 or higher
- **npm**: Comes with Node.js

### Local Development Setup

1. **Clone the repository**:

```bash
git clone https://github.com/gappy/sample-data-generator.git
cd sample-data-generator
```

2. **Install dependencies**:

```bash
npm install
```

3. **Build the TypeScript code**:

```bash
npm run build
```

4. **Run the CLI**:

```bash
npx gappy-sample-data-generator --help
```

### Global Installation (Optional)

To use the generator from anywhere on your system:

```bash
npm install -g .
gappy-sample-data-generator --help
```

## CLI Commands

### Main Commands

The generator provides four main commands:

1. **`activities`**: Generate activity data
2. **`events`**: Generate event log data
3. **`aggregates`**: Generate aggregated analytics from events
4. **`scenarios`**: List available scenario profiles

### Help

Get help for any command:

```bash
# General help
npx gappy-sample-data-generator --help

# Command-specific help
npx gappy-sample-data-generator activities --help
npx gappy-sample-data-generator events --help
npx gappy-sample-data-generator aggregates --help
```

## Generate Activities

Create Gappy activity data (things to do).

### Syntax

```bash
npx gappy-sample-data-generator activities \
  --scenario <scenario_id> \
  --count <number> \
  [--seed <string>] \
  [--output <path>] \
  [--format <json|ndjson|csv>]
```

### Required Options

- `--scenario <id>`: Scenario profile (`hotel_shibuya`, `dmo_tokyo`, `mall_shibuya`, `info_center_shibuya`)
- `--count <number>`: Number of activities to generate

### Optional Options

- `--seed <string>`: Random seed for reproducible generation
- `--output <path>`: Output file path (defaults to stdout)
- `--format <format>`: Output format (auto-detected from path if not specified)

### Examples

```bash
# Generate 100 activities for hotel scenario
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 100 \
  --output activities.json

# Generate with seed for reproducibility
npx gappy-sample-data-generator activities \
  --scenario dmo_tokyo \
  --count 200 \
  --seed demo2025 \
  --output dmo_activities.json

# Output to stdout and pipe to jq
npx gappy-sample-data-generator activities \
  --scenario mall_shibuya \
  --count 10 | jq '.[0]'

# Generate NDJSON format
npx gappy-sample-data-generator activities \
  --scenario info_center_shibuya \
  --count 50 \
  --output activities.ndjson
```

## Generate Events

Create Gap-time event logs with realistic conversion funnels.

### Syntax

```bash
npx gappy-sample-data-generator events \
  --scenario <scenario_id> \
  --count <number> \
  [--seed <string>] \
  [--from <YYYY-MM-DD>] \
  [--to <YYYY-MM-DD>] \
  [--output <path>] \
  [--format <json|ndjson>]
```

### Required Options

- `--scenario <id>`: Scenario profile
- `--count <number>`: Number of event **funnels** to generate (not individual events)

### Optional Options

- `--seed <string>`: Random seed for reproducible generation
- `--from <date>`: Start date in YYYY-MM-DD format
- `--to <date>`: End date in YYYY-MM-DD format
- `--output <path>`: Output file path (defaults to stdout)
- `--format <format>`: Output format (defaults to `ndjson`)

### Important Notes

- **Count = funnels, not events**: `--count 100` generates 100 user journeys, each containing 1-10+ individual events
- **Date range**: If not specified, generates events for the past 30 days
- **NDJSON recommended**: For large event datasets, use NDJSON format for better streaming and processing

### Examples

```bash
# Generate 1000 event funnels
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --output hotel_events.ndjson

# Generate events for specific date range
npx gappy-sample-data-generator events \
  --scenario dmo_tokyo \
  --count 500 \
  --from 2025-01-01 \
  --to 2025-01-31 \
  --output dmo_jan_events.ndjson

# Reproducible generation with seed
npx gappy-sample-data-generator events \
  --scenario mall_shibuya \
  --count 2000 \
  --seed mall_demo \
  --from 2025-02-01 \
  --to 2025-02-28 \
  --output mall_feb_events.ndjson

# Large dataset for analytics
npx gappy-sample-data-generator events \
  --scenario info_center_shibuya \
  --count 10000 \
  --from 2024-12-01 \
  --to 2025-02-28 \
  --output info_center_q4_q1.ndjson
```

## Generate Aggregates

Compute aggregated analytics from event logs.

### Syntax

```bash
npx gappy-sample-data-generator aggregates \
  --input <ndjson_path> \
  [--output <path>]
```

### Required Options

- `--input <path>`: Input NDJSON file containing events

### Optional Options

- `--output <path>`: Output file path (defaults to stdout)

### Output

Aggregates are always output in JSON format and include:

- **Summary**: Overall conversion metrics
- **By Nationality**: Breakdown by traveler nationality
- **By Area**: Breakdown by Tokyo area/neighborhood
- **By Hour**: Time-of-day patterns
- **By Channel**: Performance by channel (QR, mobile, web, kiosk)

### Examples

```bash
# Generate aggregates from events
npx gappy-sample-data-generator aggregates \
  --input hotel_events.ndjson \
  --output hotel_aggregates.json

# Process large event file
npx gappy-sample-data-generator aggregates \
  --input mall_events_full.ndjson \
  --output mall_analytics.json

# Output to stdout and extract specific metric
npx gappy-sample-data-generator aggregates \
  --input dmo_events.ndjson | jq '.summary.scanToBookingRate'
```

## List Scenarios

View all available scenario profiles.

### Syntax

```bash
npx gappy-sample-data-generator scenarios
```

### Output

Displays:
- Scenario ID
- Label
- Description
- Covered areas
- Partner ID

### Example

```bash
npx gappy-sample-data-generator scenarios

# Output:
# Available Scenarios:
# ================================================================================
#
# Hotel Shibuya (hotel_shibuya)
#   High-end hotel in Shibuya targeting Western travelers. QR codes in lobby, rooms, and concierge desk.
#   Areas: Shibuya, Harajuku, Omotesando, Shinjuku, Ebisu, Daikanyama
#   Partner ID: partner_hotel_shibuya_001
# ...
```

## Output Formats

### JSON

Standard JSON array format. Human-readable, easy to inspect.

**Best for**: Activities, aggregates, small event sets

```json
[
  {
    "id": "activity_1",
    "title": "Ramen Experience",
    ...
  }
]
```

### NDJSON (Newline-Delimited JSON)

One JSON object per line. Streaming-friendly, efficient for large datasets.

**Best for**: Events, large datasets

```
{"eventId":"event_1","eventType":"qr_scan",...}
{"eventId":"event_2","eventType":"activity_view",...}
{"eventId":"event_3","eventType":"booking_complete",...}
```

### CSV

Comma-separated values. Limited support.

**Best for**: Spreadsheet import (activities only)

## Common Workflows

### Demo Preparation

```bash
# 1. Generate activities
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 100 \
  --seed demo2025 \
  --output demo_activities.json

# 2. Generate events
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --seed demo2025 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output demo_events.ndjson

# 3. Generate aggregates
npx gappy-sample-data-generator aggregates \
  --input demo_events.ndjson \
  --output demo_aggregates.json
```

### QA Environment Setup

```bash
# Generate diverse data for testing
for scenario in hotel_shibuya dmo_tokyo mall_shibuya info_center_shibuya; do
  npx gappy-sample-data-generator activities \
    --scenario $scenario \
    --count 200 \
    --output qa_${scenario}_activities.json

  npx gappy-sample-data-generator events \
    --scenario $scenario \
    --count 500 \
    --output qa_${scenario}_events.ndjson
done
```

### Time-Series Data Generation

```bash
# Generate month-by-month data
for month in {01..12}; do
  npx gappy-sample-data-generator events \
    --scenario dmo_tokyo \
    --count 2000 \
    --from 2025-${month}-01 \
    --to 2025-${month}-28 \
    --seed dmo_2025_${month} \
    --output dmo_2025_${month}.ndjson
done

# Combine all months
cat dmo_2025_*.ndjson > dmo_2025_full.ndjson

# Generate aggregates
npx gappy-sample-data-generator aggregates \
  --input dmo_2025_full.ndjson \
  --output dmo_2025_aggregates.json
```

## Troubleshooting

### "Unknown scenario" error

Make sure you're using one of the valid scenario IDs:
- `hotel_shibuya`
- `dmo_tokyo`
- `mall_shibuya`
- `info_center_shibuya`

Run `npx gappy-sample-data-generator scenarios` to see all available scenarios.

### "Invalid date format" error

Dates must be in `YYYY-MM-DD` format:
- ✅ `--from 2025-01-01`
- ❌ `--from 01/01/2025`
- ❌ `--from 2025-1-1`

### "from date must be before to date" error

Check that your date range is correct:
- ✅ `--from 2025-01-01 --to 2025-01-31`
- ❌ `--from 2025-01-31 --to 2025-01-01`

### Build errors

If you encounter TypeScript build errors:

```bash
# Clean and rebuild
npm run clean
npm run build
```

## Next Steps

- **[Scenario Profiles](./02-scenario-profiles.md)**: Understand each scenario in detail
- **[Data Models](./03-data-models-and-fields.md)**: Learn about data structures
- **[Examples](../examples/commands.md)**: More command examples
