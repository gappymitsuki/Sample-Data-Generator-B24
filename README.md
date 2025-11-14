# Gappy Sample Data Generator

> Generate realistic mock Gappy data (by nationality, time, area) for demos and QA environments.

**本リポジトリは、国籍・時間帯・エリアなどを考慮したリアルな架空Gappyデータを生成し、デモ・検証環境・ダッシュボード検証に利用するためのサンプルデータジェネレーターです。**

A standalone Node.js/TypeScript CLI tool that produces realistic mock data for the [Gappy](https://gappy.com) platform - an AI-powered "gap-time things-to-do" platform for inbound travelers in Japan.

---

## Quick Start

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Generate sample activities
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 100 \
  --output activities.json

# Generate sample events
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --output events.ndjson

# Generate aggregates
npx gappy-sample-data-generator aggregates \
  --input events.ndjson \
  --output aggregates.json
```

---

## What Does It Generate?

### 1. Activities

Things to do in Tokyo - restaurants, experiences, attractions, etc.

```json
{
  "id": "activity_hotel_shibuya_23",
  "partnerId": "partner_hotel_shibuya_001",
  "title": "Traditional Tea Ceremony in Omotesando",
  "category": "Culture",
  "area": "Omotesando",
  "typicalDurationMinutes": 90,
  "priceRangeBucket": "¥¥¥",
  "tags": ["traditional", "english-friendly", "instagram-worthy"],
  "languagesSupported": ["en", "ja", "zh", "fr"]
}
```

### 2. Events

User interaction logs - from QR scans to completed bookings.

```
QR Scan → Activity View → Save → Booking Start → Booking Complete
```

Events form realistic conversion funnels with scenario-specific rates.

### 3. Aggregates

Pre-computed analytics for dashboards.

```json
{
  "summary": {
    "totalBookings": 247,
    "scanToBookingRate": 0.27
  },
  "byNationality": [...],
  "byArea": [...],
  "byHour": [...]
}
```

---

## Features

### 🎯 **Scenario-Based Generation**

Four pre-configured scenarios matching real Gappy deployment contexts:

- **`hotel_shibuya`**: High-end hotel targeting Western travelers
- **`dmo_tokyo`**: Tokyo DMO with comprehensive city coverage
- **`mall_shibuya`**: Shopping mall with high Asian traveler traffic
- **`info_center_shibuya`**: Tourist information center with diverse visitors

Each scenario has customized nationality distributions, time-of-day patterns, conversion rates, and area focus.

### 📊 **Realistic Distributions**

Generated data reflects realistic patterns:

- **Nationality**: Based on actual inbound traveler statistics
- **Time-of-day**: Morning/afternoon/evening/late-night patterns
- **Area**: Tokyo neighborhoods (Shibuya, Asakusa, Shinjuku, etc.)
- **Conversion funnels**: Believable scan → booking rates

### 🎲 **Deterministic & Random**

- **With seed**: Produces identical output for reproducible demos
- **Without seed**: Generates fresh random data each time

```bash
# Reproducible (same output every time)
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --seed demo2025 \
  --output events.ndjson

# Random (different output each time)
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --output events.ndjson
```

### 📁 **Multiple Output Formats**

- **JSON**: Human-readable, ideal for activities and aggregates
- **NDJSON**: Streaming-friendly, ideal for large event datasets
- **CSV**: (limited) for spreadsheet analysis

---

## CLI Commands

### List Scenarios

```bash
npx gappy-sample-data-generator scenarios
```

### Generate Activities

```bash
npx gappy-sample-data-generator activities \
  --scenario <scenario_id> \
  --count <number> \
  [--seed <string>] \
  [--output <path>]
```

### Generate Events

```bash
npx gappy-sample-data-generator events \
  --scenario <scenario_id> \
  --count <number> \
  [--seed <string>] \
  [--from <YYYY-MM-DD>] \
  [--to <YYYY-MM-DD>] \
  [--output <path>]
```

**Note**: `--count` specifies number of **funnels** (user journeys), not individual events. Each funnel generates 1-10+ events.

### Generate Aggregates

```bash
npx gappy-sample-data-generator aggregates \
  --input <ndjson_path> \
  [--output <path>]
```

---

## Use Cases

### Sales Demos

Generate consistent, impressive data for prospect presentations:

```bash
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 3000 \
  --seed demo_q1_2025 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output hotel_demo_q1.ndjson
```

### QA Testing

Quickly populate test environments:

```bash
for scenario in hotel_shibuya dmo_tokyo mall_shibuya info_center_shibuya; do
  npx gappy-sample-data-generator events \
    --scenario $scenario \
    --count 500 \
    --output qa_${scenario}.ndjson
done
```

### Analytics Development

Create datasets for dashboard development:

```bash
# Generate large event dataset
npx gappy-sample-data-generator events \
  --scenario dmo_tokyo \
  --count 10000 \
  --from 2024-10-01 \
  --to 2025-03-31 \
  --output analytics_data.ndjson

# Generate aggregates
npx gappy-sample-data-generator aggregates \
  --input analytics_data.ndjson \
  --output analytics_aggregates.json
```

---

## Example Output

See sample outputs in [`examples/sample-output/`](./examples/sample-output/):

- [`hotel_shibuya_activities_small.json`](./examples/sample-output/hotel_shibuya_activities_small.json)
- [`hotel_shibuya_events_small.ndjson`](./examples/sample-output/hotel_shibuya_events_small.ndjson)
- [`hotel_shibuya_aggregates_small.json`](./examples/sample-output/hotel_shibuya_aggregates_small.json)

---

## Documentation

Comprehensive documentation available in [`docs/`](./docs/):

- **[00-overview.md](./docs/00-overview.md)**: Project overview and architecture
- **[01-install-and-cli-usage.md](./docs/01-install-and-cli-usage.md)**: Installation and CLI guide
- **[02-scenario-profiles.md](./docs/02-scenario-profiles.md)**: Detailed scenario descriptions
- **[03-data-models-and-fields.md](./docs/03-data-models-and-fields.md)**: Data structure reference
- **[04-randomness-and-seeding.md](./docs/04-randomness-and-seeding.md)**: Reproducibility guide
- **[05-integrating-with-other-gappy-repos.md](./docs/05-integrating-with-other-gappy-repos.md)**: Integration patterns

More examples: **[examples/commands.md](./examples/commands.md)**

---

## Repository Structure

```
gappy-sample-data-generator/
├── README.md                     # This file
├── package.json
├── tsconfig.json
├── src/
│   ├── cli/                      # CLI entry and commands
│   │   ├── index.ts              # Main CLI entry
│   │   └── commands/
│   │       ├── generateActivities.ts
│   │       ├── generateEvents.ts
│   │       └── generateAggregates.ts
│   ├── scenarios/                # Scenario configurations
│   │   ├── hotelShibuya.ts
│   │   ├── dmoTokyo.ts
│   │   ├── mallShibuya.ts
│   │   └── infoCenterShibuya.ts
│   ├── generators/               # Data generation logic
│   │   ├── activitiesGenerator.ts
│   │   ├── eventsGenerator.ts
│   │   └── aggregatesGenerator.ts
│   └── lib/                      # Utilities
│       ├── random.ts             # Seeded random helpers
│       ├── timeDistributions.ts
│       ├── nationalityDistributions.ts
│       ├── areaDistributions.ts
│       ├── output.ts
│       ├── activityTypes.ts
│       ├── eventTypes.ts
│       └── scenarioTypes.ts
├── examples/
│   ├── commands.md               # Example commands
│   └── sample-output/            # Sample generated data
└── docs/                         # Comprehensive documentation
    ├── 00-overview.md
    ├── 01-install-and-cli-usage.md
    ├── 02-scenario-profiles.md
    ├── 03-data-models-and-fields.md
    ├── 04-randomness-and-seeding.md
    └── 05-integrating-with-other-gappy-repos.md
```

---

## Development

### Prerequisites

- Node.js 18.0.0 or higher
- npm

### Setup

```bash
# Clone repository
git clone https://github.com/gappy/sample-data-generator.git
cd sample-data-generator

# Install dependencies
npm install

# Build TypeScript
npm run build

# Run CLI
npx gappy-sample-data-generator --help
```

### Scripts

```bash
npm run build       # Compile TypeScript
npm run dev         # Watch mode for development
npm run clean       # Remove build artifacts
npm test            # Run tests (coming soon)
```

### Adding New Scenarios

1. Create new scenario file in `src/scenarios/`
2. Define `ScenarioConfig` with customized parameters
3. Export in `src/scenarios/index.ts`
4. Rebuild: `npm run build`

See [`src/scenarios/hotelShibuya.ts`](./src/scenarios/hotelShibuya.ts) as an example.

---

## Tech Stack

- **Language**: TypeScript
- **Runtime**: Node.js (ESM modules)
- **CLI Framework**: Commander.js
- **Random Generation**: seedrandom (deterministic PRNG)
- **Build**: TypeScript compiler

---

## Design Principles

### 1. Realistic Over Random

Data should look and feel like real user behavior:
- Plausible nationality distributions
- Realistic time-of-day patterns
- Believable conversion funnels
- Appropriate area clustering

### 2. Scenario-Driven

Different deployment contexts have different patterns:
- Hotel guests vs. DMO visitors vs. mall shoppers
- Western travelers vs. Asian travelers
- High-end vs. budget-conscious

### 3. Reproducible Yet Flexible

- Use seeds for demos and testing
- Use randomness for exploration
- Same seed = identical output

### 4. Integration-Ready

- Standard formats (JSON, NDJSON)
- Schema-aligned structures
- Easy to import/export
- Streaming-friendly

---

## Constraints & Non-Goals

### ✅ Does

- Generate realistic sample data
- Support multiple scenarios
- Produce reproducible datasets
- Export standard formats

### ❌ Doesn't

- Call external APIs
- Require production credentials
- Contain real user data (PII)
- Generate images or media files

---

## Related Gappy Repositories

- **Gappy Activity JSON Schema**: Activity data schema definitions
- **Gap-time Event Log Schema**: Event logging standards
- **Sales Demo Bundle (B23)**: Demo environment setup
- **Gappy Analytics Dashboard**: Analytics visualization

See [Integration Guide](./docs/05-integrating-with-other-gappy-repos.md) for details.

---

## Contributing

This is an internal Gappy tool. For issues or improvements:

1. Open an issue describing the problem/enhancement
2. Discuss approach with the team
3. Submit PR with tests and documentation
4. Update relevant docs

---

## License

MIT License - see [LICENSE](./LICENSE) file for details.

---

## Support

For questions or issues:

- Open an issue in this repository
- Contact the Gappy development team
- See [documentation](./docs/) for detailed guides

---

## Task Reference

**B24 – Internal Tools – Sample Data Generator**

> EN: Build a sample-data generator tool that produces realistic mock Gappy data (by nationality, time, area) for demos and QA environments.

> JP: 国籍・時間帯・エリアなどを考慮したリアルな架空Gappyデータを生成し、デモや検証環境で使えるサンプルデータを量産するジェネレーターリポジトリを作成する。

---

Made with ❤️ by the Gappy Team
