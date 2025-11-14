# Overview

## Gappy Sample Data Generator

**Gappy Sample Data Generator** is a standalone Node.js/TypeScript CLI tool that produces realistic mock data for the Gappy platform. It's designed to support:

- **Sales demos**: Showcase Gappy capabilities with realistic, scenario-specific data
- **QA environments**: Test features with diverse data patterns
- **Analytics prototyping**: Develop dashboards and reports with statistically meaningful datasets
- **Local development**: Populate dev environments quickly

## Japanese Summary / 日本語概要

本リポジトリは、**国籍・時間帯・エリアなどを考慮したリアルな架空Gappyデータを生成し、デモ・検証環境・ダッシュボード検証に利用するためのサンプルデータジェネレーター**です。

TypeScript製のCLIツールとして、以下の機能を提供します：

- **アクティビティデータ生成**: カテゴリ、エリア、価格帯など
- **イベントログ生成**: QRスキャンから予約完了までのファネル
- **集計データ生成**: ダッシュボード用の分析データ

シナリオベースの設定により、ホテル・DMO・ショッピングモール・インフォメーションセンターなど、異なる配置場所に適したデータを生成できます。

## What is Gappy?

**Gappy** is an AI-powered "gap-time things-to-do" platform for inbound travelers in Japan. It helps travelers discover and book activities during their free time ("gap time") - whether that's 30 minutes between meetings, 2 hours before dinner, or a full afternoon.

Gappy partners with hotels, DMOs (Destination Marketing Organizations), shopping malls, and tourist information centers to provide context-aware activity recommendations via QR codes, mobile apps, and web interfaces.

## Why This Generator?

Real production data contains PII and can't be used for demos or shared environments. Hand-crafted sample data is time-consuming and lacks realistic patterns.

This generator solves both problems by:

1. **Producing statistically realistic data** based on actual inbound traveler patterns
2. **Supporting multiple deployment scenarios** (hotel, DMO, mall, info center)
3. **Generating complete conversion funnels** (scan → view → save → booking)
4. **Being deterministic** when seeded, ensuring reproducible demos
5. **Outputting standard formats** (JSON, NDJSON) for easy integration

## Key Features

### 🎯 Scenario-Based Generation

Four pre-configured scenarios matching real Gappy deployment contexts:

- **Hotel Shibuya**: High-end hotel targeting Western travelers
- **DMO Tokyo**: Comprehensive Tokyo coverage, diverse traveler mix
- **Mall Shibuya**: Shopping mall with high Asian traveler traffic
- **Info Center Shibuya**: Tourist information center, very diverse visitors

Each scenario has customized:
- Nationality distributions
- Time-of-day patterns
- Area focus
- Conversion rates
- Category distributions

### 📊 Three Data Types

1. **Activities**: Things to do (food, nightlife, culture, shopping, etc.)
2. **Events**: User behavior logs (QR scans, views, saves, bookings)
3. **Aggregates**: Pre-computed analytics from event logs

### 🔄 Realistic Conversion Funnels

Events are generated as complete user journeys:

```
QR Scan → Activity View(s) → Save → Booking Start → Booking Complete
```

Each step has scenario-specific conversion rates, creating believable analytics.

### 🎲 Deterministic & Random

- **With seed**: Produces identical output for reproducible demos
- **Without seed**: Generates fresh random data each time

### 📁 Multiple Output Formats

- **JSON**: Human-readable, ideal for activities and aggregates
- **NDJSON**: Streaming-friendly, ideal for large event datasets
- **CSV**: (limited support) for spreadsheet analysis

## Use Cases

### Sales Demos

Generate consistent, impressive-looking data for prospect presentations:

```bash
# Generate hotel demo data with seed
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --seed demo2025 \
  --output hotel_demo.ndjson
```

### QA Testing

Quickly populate test environments with varied data:

```bash
# Generate diverse activity set for QA
npx gappy-sample-data-generator activities \
  --scenario dmo_tokyo \
  --count 500 \
  --output qa_activities.json
```

### Analytics Development

Create datasets for dashboard and reporting development:

```bash
# Generate large event dataset
npx gappy-sample-data-generator events \
  --scenario mall_shibuya \
  --count 10000 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output mall_q1_events.ndjson

# Generate aggregates for dashboard
npx gappy-sample-data-generator aggregates \
  --input mall_q1_events.ndjson \
  --output mall_q1_aggregates.json
```

## Architecture

The generator is organized into:

- **`lib/`**: Core utilities (random, distributions, output formatting)
- **`scenarios/`**: Scenario configurations with realistic parameters
- **`generators/`**: Data generation logic for activities, events, and aggregates
- **`cli/`**: Command-line interface and command handlers

All components use strong TypeScript typing for safety and developer experience.

## Next Steps

- **[Installation & CLI Usage](./01-install-and-cli-usage.md)**: Get started with the generator
- **[Scenario Profiles](./02-scenario-profiles.md)**: Learn about each scenario
- **[Data Models](./03-data-models-and-fields.md)**: Understand the data structures
- **[Randomness & Seeding](./04-randomness-and-seeding.md)**: Control reproducibility
- **[Integration](./05-integrating-with-other-gappy-repos.md)**: Use with other Gappy tools

## License

MIT License - see LICENSE file for details.

## Support

For issues or questions:
- Open an issue in this repository
- Contact the Gappy development team
