# Integrating with Other Gappy Repos

This guide explains how to use generated sample data with other Gappy repositories and tools.

## Overview

The Sample Data Generator produces data compatible with:

- **Gappy Activity JSON Schema**: Activities conform to schema
- **Gap-time Event Log Schema**: Events follow event log format
- **Sales Demo Bundle (B23)**: Ready for demo environments
- **Analytics Dashboards**: Pre-computed aggregates
- **QA Test Suites**: Reproducible test data

## Integration Points

### 1. Gappy Activity JSON Schema

**Repository**: `gappy-activity-json-schema`

**Purpose**: Validate generated activities against official schema.

#### Usage

```bash
# Generate activities
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 100 \
  --output activities.json

# Validate against schema (in activity schema repo)
npx ajv validate -s gappy-activity-schema.json -d activities.json
```

#### Schema Alignment

Generated activities include all required fields:
- ✅ `id`, `partnerId`, `title`
- ✅ `category`, `area`
- ✅ `typicalDurationMinutes`
- ✅ `priceRangeBucket`
- ✅ `tags`, `languagesSupported`

Optional fields (can be added in post-processing):
- Images/photos
- Full descriptions
- Booking URLs
- Partner details

### 2. Gap-time Event Log Schema

**Repository**: `gap-time-event-log-schema`

**Purpose**: Ensure events conform to logging standards.

#### Usage

```bash
# Generate events
npx gappy-sample-data-generator events \
  --scenario dmo_tokyo \
  --count 1000 \
  --output events.ndjson

# Validate events (in event schema repo)
cat events.ndjson | ./validate-events.sh
```

#### Event Types Alignment

All five event types are generated:
- ✅ `qr_scan`
- ✅ `activity_view`
- ✅ `activity_save`
- ✅ `booking_start`
- ✅ `booking_complete`

Each with appropriate required/optional fields.

### 3. Sales Demo Bundle (B23)

**Repository**: `gappy-sales-demo-bundle`

**Purpose**: Populate demo environment with realistic data.

#### Demo Setup Workflow

```bash
# 1. Generate activities for demo
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 100 \
  --seed demo_2025_q1 \
  --output demo/activities.json

# 2. Generate events for demo
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 2000 \
  --seed demo_2025_q1 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output demo/events.ndjson

# 3. Generate aggregates for dashboard
npx gappy-sample-data-generator aggregates \
  --input demo/events.ndjson \
  --output demo/aggregates.json

# 4. Import into demo bundle (in demo bundle repo)
npm run import:activities demo/activities.json
npm run import:events demo/events.ndjson
npm run import:aggregates demo/aggregates.json
```

#### Demo Best Practices

1. **Use seeds**: Ensure demos are reproducible
2. **Realistic timeframes**: Use recent date ranges
3. **Appropriate scale**: 1000-5000 funnels for demos
4. **Multiple scenarios**: Generate data for different demo contexts

### 4. Analytics Dashboards

**Repository**: `gappy-analytics-dashboard`

**Purpose**: Test dashboard with realistic data patterns.

#### Dashboard Development Workflow

```bash
# Generate large event dataset
npx gappy-sample-data-generator events \
  --scenario dmo_tokyo \
  --count 10000 \
  --from 2024-10-01 \
  --to 2025-03-31 \
  --output dashboard_events.ndjson

# Generate aggregates
npx gappy-sample-data-generator aggregates \
  --input dashboard_events.ndjson \
  --output dashboard_aggregates.json

# Import to dashboard (in dashboard repo)
npm run db:import dashboard_events.ndjson
npm run cache:warm dashboard_aggregates.json
```

#### Testing Different Scenarios

```bash
# Generate data for each scenario to test dashboard versatility
for scenario in hotel_shibuya dmo_tokyo mall_shibuya info_center_shibuya; do
  npx gappy-sample-data-generator events \
    --scenario $scenario \
    --count 5000 \
    --seed dashboard_test_${scenario} \
    --from 2025-01-01 \
    --to 2025-03-31 \
    --output dashboard_${scenario}.ndjson

  npx gappy-sample-data-generator aggregates \
    --input dashboard_${scenario}.ndjson \
    --output dashboard_${scenario}_agg.json
done
```

### 5. QA and Testing

**Repository**: Various test suites

**Purpose**: Provide consistent test data.

#### QA Environment Setup

```bash
#!/bin/bash
# qa-setup.sh - Run this to populate QA environment

QA_SEED="qa_stable_v1"

echo "Generating QA data..."

# Activities
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 200 \
  --seed ${QA_SEED}_activities \
  --output qa/activities.json

# Events
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --seed ${QA_SEED}_events \
  --from 2025-01-01 \
  --to 2025-01-31 \
  --output qa/events.ndjson

# Aggregates
npx gappy-sample-data-generator aggregates \
  --input qa/events.ndjson \
  --output qa/aggregates.json

echo "QA data generated successfully"
```

#### Integration Tests

```typescript
// test/integration/data.test.ts

import { generateActivities } from "@gappy/sample-data-generator";

describe("Activity Integration", () => {
  it("should generate valid activities", () => {
    const activities = generateActivities({
      count: 10,
      scenario: getScenario("hotel_shibuya"),
      seed: "test-seed-123",
    });

    expect(activities).toHaveLength(10);
    activities.forEach((activity) => {
      expect(activity).toHaveProperty("id");
      expect(activity).toHaveProperty("title");
      // ... more validation
    });
  });
});
```

## Data Pipeline Integration

### Batch Processing

```bash
#!/bin/bash
# batch-generate.sh - Generate data for multiple scenarios and time periods

SCENARIOS=("hotel_shibuya" "dmo_tokyo" "mall_shibuya" "info_center_shibuya")
MONTHS=("2025-01" "2025-02" "2025-03")

for scenario in "${SCENARIOS[@]}"; do
  echo "Processing scenario: $scenario"

  for month in "${MONTHS[@]}"; do
    echo "  Month: $month"

    # Calculate dates
    FROM="${month}-01"
    TO="${month}-28"

    # Generate events
    npx gappy-sample-data-generator events \
      --scenario $scenario \
      --count 2000 \
      --seed batch_${scenario}_${month} \
      --from $FROM \
      --to $TO \
      --output data/${scenario}_${month}.ndjson

    # Generate aggregates
    npx gappy-sample-data-generator aggregates \
      --input data/${scenario}_${month}.ndjson \
      --output data/${scenario}_${month}_agg.json
  done
done

echo "Batch generation complete"
```

### CI/CD Integration

```yaml
# .github/workflows/generate-test-data.yml

name: Generate Test Data

on:
  schedule:
    - cron: "0 0 * * 0" # Weekly on Sunday
  workflow_dispatch: # Manual trigger

jobs:
  generate:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout sample generator
        uses: actions/checkout@v3
        with:
          repository: gappy/sample-data-generator

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm install

      - name: Build generator
        run: npm run build

      - name: Generate test data
        run: |
          npx gappy-sample-data-generator events \
            --scenario hotel_shibuya \
            --count 1000 \
            --seed ci_weekly_$(date +%Y%U) \
            --output test-data/events.ndjson

      - name: Upload artifact
        uses: actions/upload-artifact@v3
        with:
          name: test-data
          path: test-data/
```

## API Integration

### REST API Seeding

```typescript
// scripts/seed-api.ts

import axios from "axios";
import fs from "fs";

async function seedAPI() {
  // Read generated data
  const activities = JSON.parse(
    fs.readFileSync("data/activities.json", "utf-8")
  );

  // POST to API
  for (const activity of activities) {
    await axios.post("https://api.gappy.com/activities", activity, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
  }

  console.log(`Seeded ${activities.length} activities`);
}

seedAPI();
```

### Database Seeding

```typescript
// scripts/seed-db.ts

import { PrismaClient } from "@prisma/client";
import { generateActivities } from "./generator";

const prisma = new PrismaClient();

async function seedDatabase() {
  const activities = generateActivities({
    count: 1000,
    scenario: getScenario("hotel_shibuya"),
    seed: "db-seed-v1",
  });

  await prisma.activity.createMany({
    data: activities.map((a) => ({
      id: a.id,
      partnerId: a.partnerId,
      title: a.title,
      description: a.shortDescription,
      category: a.category,
      // ... map other fields
    })),
  });

  console.log("Database seeded successfully");
}

seedDatabase();
```

## Best Practices

### 1. Version Control Generated Data (Sometimes)

**Do commit**:
- Small example files for documentation
- Golden test files for regression testing
- CI/CD generation scripts

**Don't commit**:
- Large generated datasets
- Temporary exploration data
- Personal dev environment data

### 2. Document Generation Commands

Always document how data was generated:

```markdown
## Test Data

Generated using:

\`\`\`bash
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 5000 \
  --seed test_v1.2 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output test_events.ndjson
\`\`\`

To regenerate: `npm run generate:test-data`
```

### 3. Separate Environments

Use different seeds for different environments:

```bash
# Development
--seed dev_$(whoami)_$(date +%Y%m%d)

# QA
--seed qa_stable_v1

# Staging
--seed staging_v2.0

# Demo
--seed demo_2025_q1
```

### 4. Keep Seeds Consistent

For stable environments (QA, demos), use version-controlled seeds:

```json
{
  "seeds": {
    "qa": "qa_stable_v1.0",
    "demo_hotel": "demo_hotel_2025_q1",
    "demo_dmo": "demo_dmo_2025_q1"
  }
}
```

### 5. Validate After Generation

Always validate generated data:

```bash
# Generate
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --output events.ndjson

# Validate format
head -1 events.ndjson | jq .

# Check event count
wc -l events.ndjson

# Validate against schema
./validate-events.sh events.ndjson
```

## Example: Complete Integration

```bash
#!/bin/bash
# complete-demo-setup.sh
# Complete workflow for setting up a demo environment

set -e

DEMO_NAME="hotel_shibuya_q1_2025"
SEED="demo_${DEMO_NAME}"
OUTPUT_DIR="demo/${DEMO_NAME}"

echo "Setting up demo: ${DEMO_NAME}"

# 1. Create output directory
mkdir -p ${OUTPUT_DIR}

# 2. Generate activities
echo "Generating activities..."
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 150 \
  --seed ${SEED}_activities \
  --output ${OUTPUT_DIR}/activities.json

# 3. Generate events for Q1
echo "Generating events..."
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 5000 \
  --seed ${SEED}_events \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output ${OUTPUT_DIR}/events.ndjson

# 4. Generate aggregates
echo "Generating aggregates..."
npx gappy-sample-data-generator aggregates \
  --input ${OUTPUT_DIR}/events.ndjson \
  --output ${OUTPUT_DIR}/aggregates.json

# 5. Validate data
echo "Validating data..."
echo "  Activities: $(jq '. | length' ${OUTPUT_DIR}/activities.json)"
echo "  Events: $(wc -l < ${OUTPUT_DIR}/events.ndjson)"
echo "  Bookings: $(jq '.summary.totalBookings' ${OUTPUT_DIR}/aggregates.json)"

# 6. Import to demo environment
echo "Importing to demo environment..."
cd ../gappy-demo-environment
npm run import:all ../${OUTPUT_DIR}

echo "Demo setup complete!"
echo "Access at: https://demo.gappy.com/${DEMO_NAME}"
```

## Troubleshooting

### Data Format Mismatches

If integration fails due to format issues:

1. Check schema versions match
2. Validate with schema tools
3. Add transformation layer if needed

### Performance Issues

For large datasets:

1. Use NDJSON for streaming
2. Generate in batches
3. Use database bulk imports
4. Consider parallelization

### Seed Synchronization

When sharing generated data:

1. Document the seed used
2. Share the generation command
3. Version control the seed
4. Verify checksums match

## Next Steps

- **[CLI Usage](./01-install-and-cli-usage.md)**: Learn generation commands
- **[Scenarios](./02-scenario-profiles.md)**: Choose appropriate scenarios
- **[Examples](../examples/commands.md)**: See integration examples
- **[Seeding](./04-randomness-and-seeding.md)**: Understand reproducibility
