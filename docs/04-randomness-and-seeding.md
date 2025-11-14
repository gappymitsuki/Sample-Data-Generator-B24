# Randomness and Seeding

The Gappy Sample Data Generator uses **deterministic random number generation**, allowing you to produce both random and reproducible datasets.

## Overview

### Without Seed: True Randomness

When no seed is provided, the generator produces different output each time:

```bash
# Run 1
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --output run1.ndjson

# Run 2
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --output run2.ndjson

# Results will be different
```

**Use when**: You need fresh, varied data for testing or development.

### With Seed: Reproducible Generation

When a seed is provided, the generator produces **identical output** for the same parameters:

```bash
# Run 1
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --seed demo2025 \
  --output run1.ndjson

# Run 2 (same seed)
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --seed demo2025 \
  --output run2.ndjson

# Results will be IDENTICAL
diff run1.ndjson run2.ndjson  # No differences
```

**Use when**: You need consistent data for demos, testing, or documentation.

## How Seeding Works

### Implementation

The generator uses the `seedrandom` library to create a **pseudo-random number generator (PRNG)** initialized with your seed string.

```typescript
import seedrandom from "seedrandom";

// Without seed - uses random seed
const rng1 = seedrandom();

// With seed - deterministic
const rng2 = seedrandom("my-seed-123");
const rng3 = seedrandom("my-seed-123");

// rng2 and rng3 will produce identical sequences
```

### Seed Format

Seeds can be any string:

- ✅ `"demo2025"`
- ✅ `"hotel_shibuya_jan"`
- ✅ `"reproducible-test-123"`
- ✅ `"客户演示2025"`
- ✅ Even emojis: `"🏨🗼🗾"`

**Best Practice**: Use descriptive seeds that indicate purpose:
- `demo2025` - for 2025 demos
- `qa_hotel_v1` - for QA testing version 1
- `analytics_prototype` - for analytics development

## Use Cases

### 1. Sales Demos

Generate consistent demo data that looks impressive:

```bash
# Generate demo dataset
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 5000 \
  --seed hotel_demo_q1_2025 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output hotel_demo.ndjson

# You can regenerate this exact dataset anytime
# Perfect for rehearsing demos
```

**Benefits**:
- Demo script matches data exactly
- Can practice walkthrough with same data
- Easy to recreate if file is lost
- Colleagues can generate identical dataset

### 2. Documentation and Examples

Create example data for docs:

```bash
# Generate example for documentation
npx gappy-sample-data-generator activities \
  --scenario dmo_tokyo \
  --count 10 \
  --seed docs_example_v1 \
  --output docs_example.json

# Anyone following the docs gets the same output
```

### 3. Regression Testing

Ensure changes don't break data generation:

```bash
# Test script
npx gappy-sample-data-generator events \
  --scenario mall_shibuya \
  --count 100 \
  --seed test_regression_v1 \
  --output test_output.ndjson

# Compare against golden file
diff test_output.ndjson golden_output.ndjson
```

### 4. QA Environment Setup

Populate QA environment with known data:

```bash
# QA setup script
for scenario in hotel_shibuya dmo_tokyo mall_shibuya info_center_shibuya; do
  npx gappy-sample-data-generator events \
    --scenario $scenario \
    --count 1000 \
    --seed qa_${scenario}_stable \
    --output qa_${scenario}.ndjson
done

# QA team always gets same data for testing
```

### 5. A/B Testing

Generate datasets for comparison:

```bash
# Baseline
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 5000 \
  --seed experiment_baseline \
  --output baseline.ndjson

# Variant (same seed, different scenario config)
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya_variant \
  --count 5000 \
  --seed experiment_baseline \
  --output variant.ndjson
```

## Important Considerations

### What Seed Controls

Seeds control **all random decisions**:
- Nationality selection
- Area selection
- Time-of-day distribution
- Activity categories
- Conversion funnel outcomes
- Event timing
- Prices

### What Seed Doesn't Control

Seeds don't affect:
- Scenario configurations (nationality weights, conversion rates, etc.)
- Count of records generated
- Date ranges (if specified)
- Output format

### Seed Sensitivity

**Different parameters = different output**, even with same seed:

```bash
# These will produce DIFFERENT outputs despite same seed:

# Different count
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 100 --seed test123
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 200 --seed test123

# Different scenario
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 100 --seed test123
npx gappy-sample-data-generator events --scenario dmo_tokyo --count 100 --seed test123

# Different date range
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 100 --seed test123 --from 2025-01-01 --to 2025-01-31
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 100 --seed test123 --from 2025-02-01 --to 2025-02-28
```

**Key Point**: To get identical output, ALL parameters must match (scenario, count, seed, date range).

## Best Practices

### For Demos

1. **Use descriptive seeds**: `demo_hotel_shibuya_2025` not `test123`
2. **Document the command**: Save the exact CLI command used
3. **Version your seeds**: `demo_v1`, `demo_v2` for iterations
4. **Test beforehand**: Generate and review data before the actual demo

```bash
# Good demo setup
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 3000 \
  --seed demo_hotel_shibuya_q1_2025_v2 \
  --from 2025-01-01 \
  --to 2025-03-31 \
  --output hotel_shibuya_demo_q1.ndjson
```

### For QA

1. **Use stable seeds**: Don't change seeds unnecessarily
2. **Separate seeds per environment**: `qa_stable`, `qa_staging`, `qa_dev`
3. **Document in QA plan**: Include seed in test documentation
4. **Version control**: Commit scripts with seeds

```bash
# QA environment setup script (saved in repo)
#!/bin/bash
SEED_VERSION="qa_v1.0"

npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 1000 \
  --seed ${SEED_VERSION}_hotel \
  --output qa_hotel_events.ndjson
```

### For Development

1. **Use randomness during exploration**: No seed for variety
2. **Switch to seed when sharing**: Use seed for shared datasets
3. **Different seeds for different purposes**: `dev_alice`, `dev_bob`

```bash
# Exploring data - no seed
npx gappy-sample-data-generator events \
  --scenario mall_shibuya \
  --count 100 \
  --output explore.ndjson

# Sharing with team - with seed
npx gappy-sample-data-generator events \
  --scenario mall_shibuya \
  --count 100 \
  --seed team_share_2025_01 \
  --output team_data.ndjson
```

## Verification

### Verify Reproducibility

```bash
# Generate twice with same seed
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --seed verify_test \
  --output verify1.ndjson

npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --seed verify_test \
  --output verify2.ndjson

# Check they're identical
diff verify1.ndjson verify2.ndjson

# Should output nothing (files are identical)
```

### Verify Randomness

```bash
# Generate twice without seed
npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --output random1.ndjson

npx gappy-sample-data-generator events \
  --scenario hotel_shibuya \
  --count 100 \
  --output random2.ndjson

# Check they're different
diff random1.ndjson random2.ndjson

# Should show many differences
```

## Troubleshooting

### "I used the same seed but got different output"

Check that **all parameters** match:
- ✅ Same scenario
- ✅ Same count
- ✅ Same seed
- ✅ Same date range (or both omitted)
- ✅ Same generator version

### "I want different data but similar patterns"

Use different seeds with the same scenario:

```bash
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 100 --seed variant_a
npx gappy-sample-data-generator events --scenario hotel_shibuya --count 100 --seed variant_b
```

### "I need to regenerate exactly what I had"

Document your commands! Save them in:
- README or docs
- Shell scripts
- CI/CD configs
- QA test plans

## Technical Details

### PRNG Algorithm

The generator uses the `seedrandom` library, which implements the **Alea algorithm** - a high-quality, fast PRNG suitable for simulation and testing (but not cryptography).

### Seed Hashing

Seeds are converted to internal state through hashing, so:
- Any string length works
- Similar seeds don't produce similar output
- "test1" and "test2" produce completely different sequences

### Determinism Guarantee

Given identical:
- Generator version
- Scenario configuration
- Count
- Seed
- Date range

Output will be **byte-for-byte identical**, including:
- Same event IDs
- Same timestamps
- Same nationalities
- Same areas
- Same conversion outcomes

## Next Steps

- **[CLI Usage](./01-install-and-cli-usage.md)**: Use seeds in commands
- **[Examples](../examples/commands.md)**: See seeded generation examples
- **[Integration](./05-integrating-with-other-gappy-repos.md)**: Use seeded data in pipelines
