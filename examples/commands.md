# Example CLI Commands

This document provides example commands for using the Gappy Sample Data Generator.

## Prerequisites

```bash
npm install
npm run build
```

## Generate Activities

### Hotel Shibuya - 100 activities

```bash
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 100 \
  --output ./examples/sample-output/hotel_shibuya_activities.json
```

### DMO Tokyo - 200 activities with seed

```bash
npx gappy-sample-data-generator activities \
  --scenario dmo_tokyo \
  --count 200 \
  --seed demo2025 \
  --output ./examples/sample-output/dmo_tokyo_activities.json
```

### Mall Shibuya - activities to NDJSON

```bash
npx gappy-sample-data-generator activities \
  --scenario mall_shibuya \
  --count 50 \
  --output ./examples/sample-output/mall_shibuya_activities.ndjson
```

## Generate Events

### Hotel Shibuya - 1000 event funnels

```bash
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --output ./examples/sample-output/hotel_shibuya_events.ndjson
```

### DMO Tokyo - events for specific date range

```bash
npx gappy-sample-data-generator events \
  --scenario dmo_tokyo \
  --count 500 \
  --from 2025-01-01 \
  --to 2025-01-31 \
  --output ./examples/sample-output/dmo_tokyo_events_jan.ndjson
```

### Info Center - reproducible events with seed

```bash
npx gappy-sample-data-generator events \
  --scenario info_center_shibuya \
  --count 250 \
  --seed infocenter123 \
  --output ./examples/sample-output/info_center_events.ndjson
```

### Mall Shibuya - large dataset for analytics

```bash
npx gappy-sample-data-generator events \
  --scenario mall_shibuya \
  --count 5000 \
  --from 2025-02-01 \
  --to 2025-02-28 \
  --seed mall_feb \
  --output ./examples/sample-output/mall_events_feb.ndjson
```

## Generate Aggregates

### From hotel events

```bash
npx gappy-sample-data-generator aggregates \
  --input ./examples/sample-output/hotel_shibuya_events.ndjson \
  --output ./examples/sample-output/hotel_shibuya_aggregates.json
```

### From DMO events

```bash
npx gappy-sample-data-generator aggregates \
  --input ./examples/sample-output/dmo_tokyo_events_jan.ndjson \
  --output ./examples/sample-output/dmo_tokyo_aggregates.json
```

## List Scenarios

```bash
npx gappy-sample-data-generator scenarios
```

## Output to stdout (for piping)

### Activities to stdout

```bash
npx gappy-sample-data-generator activities \
  --scenario hotel_shibuya \
  --count 10 | jq '.[0]'
```

### Events to stdout

```bash
npx gappy-sample-data-generator events \
  --scenario dmo_tokyo \
  --count 5 \
  --format json | jq '.[] | select(.eventType == "booking_complete")'
```

## Reproducible Generation

Using the same seed produces identical output:

```bash
# Run 1
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --seed test123 \
  --output run1.ndjson

# Run 2
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --seed test123 \
  --output run2.ndjson

# These files will be identical
diff run1.ndjson run2.ndjson  # No differences
```

## Advanced Usage

### Generate multiple scenarios in parallel

```bash
# Bash
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 1000 --output hotel.ndjson &
npx gappy-sample-data-generator events --scenario dmo_tokyo --count 1000 --output dmo.ndjson &
npx gappy-sample-data-generator events --scenario mall_shibuya --count 1000 --output mall.ndjson &
wait

# Create aggregates for each
for file in hotel.ndjson dmo.ndjson mall.ndjson; do
  npx gappy-sample-data-generator aggregates --input $file --output ${file%.ndjson}_aggregates.json
done
```

### Generate time-series data for dashboards

```bash
# Generate events for each month
for month in 01 02 03 04 05 06; do
  npx gappy-sample-data-generator events \
    --scenario hotel_shibuya \
    --count 2000 \
    --from 2025-${month}-01 \
    --to 2025-${month}-28 \
    --seed hotel_month_${month} \
    --output hotel_2025_${month}.ndjson
done

# Combine all months
cat hotel_2025_*.ndjson > hotel_2025_full.ndjson

# Generate aggregates
npx gappy-sample-data-generator aggregates \
  --input hotel_2025_full.ndjson \
  --output hotel_2025_aggregates.json
```

## Tips

- **NDJSON format** is recommended for events (easier to stream and process)
- **JSON format** is recommended for activities and aggregates (easier to read)
- **Use seeds** for demos to ensure consistent results
- **Date ranges** help simulate realistic time patterns
- **Count** refers to number of funnels for events, not individual events (1 funnel = 1-10+ events)
