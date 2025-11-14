# Scenario Profiles

Scenario profiles configure the generator to produce data matching specific Gappy deployment contexts. Each scenario has customized parameters for nationality distributions, time-of-day patterns, areas, conversion rates, and more.

## Available Scenarios

### 1. Hotel Shibuya (`hotel_shibuya`)

**Context**: High-end hotel in Shibuya targeting Western travelers.

**Partner ID**: `partner_hotel_shibuya_001`

**Description**: QR codes placed in hotel lobby, guest rooms, concierge desk, and restaurant. Guests use Gappy to find activities near the hotel during their stay.

#### Key Characteristics

**Areas**: Shibuya-centric with nearby neighborhoods
- Shibuya (40%)
- Harajuku (20%)
- Omotesando (15%)
- Shinjuku (10%)
- Ebisu, Daikanyama (15%)

**Nationality Mix**: Western-heavy
- US: 25%
- UK: 15%
- Australia: 12%
- France: 10%
- Germany: 10%
- Canada: 8%
- Other European: 15%
- Asia: 5%

**Time-of-Day Patterns**:
- Morning (06:00-11:59): 25% - Breakfast, morning walks
- Afternoon (12:00-17:59): 30% - Daytime activities
- Evening (18:00-22:59): 35% - Dinner, nightlife (peak)
- Late Night (23:00-05:59): 10% - Late activities

**Conversion Rates**:
- QR Scan → View: 65%
- View → Save: 30%
- Save → Booking Start: 18%
- Booking Start → Complete: 75%

**Category Focus**:
- Food: 30%
- Nightlife: 20%
- Culture: 15%
- Shopping: 15%
- Walk: 10%
- Other: 10%

**Use Cases**:
- Hotel partnership demos
- Concierge service prototypes
- Guest activity tracking

---

### 2. DMO Tokyo (`dmo_tokyo`)

**Context**: Tokyo Destination Marketing Organization partnership with comprehensive citywide coverage.

**Partner ID**: `partner_dmo_tokyo_001`

**Description**: QR codes at major tourist sites, train stations, and tourist information points across Tokyo. Serves diverse international visitors exploring the entire city.

#### Key Characteristics

**Areas**: Comprehensive Tokyo coverage
- Major areas: Shibuya, Shinjuku, Asakusa, Harajuku, Ueno, Ginza, Akihabara, Roppongi
- Secondary: Odaiba, Tokyo Station, Omotesando, Ikebukuro, Tsukiji
- Traditional: Yanaka, Kichijoji, Ryogoku

**Nationality Mix**: Balanced, Asia-heavy
- US: 18%
- South Korea: 15%
- Taiwan: 12%
- Hong Kong: 10%
- Thailand: 8%
- Australia: 8%
- UK: 7%
- France: 6%
- Germany: 5%
- Singapore: 5%
- Other: 6%

**Time-of-Day Patterns**:
- Morning: 20% - Temple visits, early markets
- Afternoon: 45% - Main sightseeing (peak)
- Evening: 25% - Evening activities
- Late Night: 10% - Late exploration

**Conversion Rates**:
- QR Scan → View: 55%
- View → Save: 25%
- Save → Booking Start: 15%
- Booking Start → Complete: 70%

**Category Focus**:
- Culture: 25%
- Food: 25%
- Walk: 15%
- Shopping: 15%
- Nature: 8%
- Nightlife: 7%
- Kids: 3%
- Other: 2%

**Use Cases**:
- DMO partnership demos
- City-wide tourism analytics
- Multi-area campaigns

---

### 3. Mall Shibuya (`mall_shibuya`)

**Context**: Shopping mall in Shibuya with high volume of Asian travelers.

**Partner ID**: `partner_mall_shibuya_001`

**Description**: QR codes at mall entrances, food courts, rest areas, and info desks. Focus on shopping and dining activities within or very near the mall.

#### Key Characteristics

**Areas**: Highly focused on Shibuya
- Shibuya: 95%
- Harajuku: 3%
- Omotesando: 2%

**Nationality Mix**: Asia-dominant
- South Korea: 20%
- Taiwan: 18%
- Hong Kong: 15%
- Thailand: 12%
- Singapore: 10%
- US: 10%
- Malaysia: 5%
- Australia: 5%
- UK: 3%
- France: 2%

**Time-of-Day Patterns**:
- Morning: 15% - Early shoppers
- Afternoon: 50% - Peak shopping hours
- Evening: 30% - Dinner and evening shopping
- Late Night: 5% - Late shoppers

**Conversion Rates**: High engagement (captive audience)
- QR Scan → View: 70%
- View → Save: 35%
- Save → Booking Start: 22%
- Booking Start → Complete: 80%

**Category Focus**:
- Shopping: 40%
- Food: 35%
- Relax: 10%
- Kids: 8%
- Other: 7%

**Use Cases**:
- Retail partnership demos
- In-mall activity recommendations
- Shopping + dining bundles

---

### 4. Info Center Shibuya (`info_center_shibuya`)

**Context**: Tourist information center in Shibuya with very diverse international visitors.

**Partner ID**: `partner_info_center_shibuya_001`

**Description**: Standalone tourist information center with QR codes, kiosks, and staff-assisted recommendations. Visitors are actively seeking activity suggestions.

#### Key Characteristics

**Areas**: Broad Tokyo coverage (info-seeking behavior)
- Shibuya: 25%
- Asakusa: 15%
- Shinjuku: 12%
- Harajuku: 10%
- Ueno: 8%
- Ginza: 7%
- Akihabara: 6%
- Odaiba, Roppongi: 9%
- Other: 8%

**Nationality Mix**: Very diverse
- US: 15%
- South Korea: 12%
- Taiwan: 10%
- Australia: 10%
- UK: 9%
- Hong Kong: 8%
- France: 7%
- Thailand: 6%
- Germany: 5%
- Canada: 5%
- Singapore: 4%
- Other European: 5%
- Other Asian: 4%

**Time-of-Day Patterns**:
- Morning: 30% - Planning morning activities
- Afternoon: 40% - Peak hours
- Evening: 20% - Evening planning
- Late Night: 10% - Late arrivals

**Conversion Rates**: High intent (seeking information)
- QR Scan → View: 75%
- View → Save: 40%
- Save → Booking Start: 20%
- Booking Start → Complete: 65%

**Category Focus**: Balanced
- Culture: 20%
- Food: 20%
- Walk: 15%
- Shopping: 15%
- Nature: 10%
- Nightlife: 10%
- Kids: 5%
- Relax: 3%
- Other: 2%

**Use Cases**:
- Tourist information center demos
- High-intent user behavior
- Diverse nationality analytics

---

## Choosing a Scenario

### For Sales Demos

**Hotel scenario** for:
- Hotel partnerships
- Concierge services
- Western traveler focus

**DMO scenario** for:
- Government/DMO partnerships
- City-wide coverage
- Diverse traveler analytics

**Mall scenario** for:
- Retail partnerships
- Asian traveler focus
- High-conversion environments

**Info Center scenario** for:
- Tourist services
- High-intent users
- Maximum diversity

### For QA Testing

Use **multiple scenarios** to test:
- Different nationality distributions
- Various conversion patterns
- Different area coverage
- Different time-of-day patterns

### For Analytics Development

**DMO Tokyo**: Best for comprehensive dashboards (all categories, areas, nationalities)

**Hotel Shibuya**: Good for focused, high-value user journey analysis

**Mall Shibuya**: Excellent for conversion optimization testing

**Info Center**: Ideal for testing diverse segmentation and filtering

## Customizing Scenarios

To create your own scenario:

1. Copy an existing scenario file in `src/scenarios/`
2. Modify the configuration parameters
3. Export the new scenario in `src/scenarios/index.ts`
4. Rebuild: `npm run build`

Example custom scenario:

```typescript
export const myCustomScenario: ScenarioConfig = {
  id: "my_custom_scenario",
  label: "My Custom Scenario",
  description: "Custom scenario for specific use case",
  partnerId: "partner_custom_001",
  areas: ["Shibuya", "Shinjuku"],
  nationalityDistribution: [
    { code: "US", weight: 50 },
    { code: "GB", weight: 50 },
  ],
  timeOfDayDistribution: {
    morning: 0.25,
    afternoon: 0.25,
    evening: 0.25,
    lateNight: 0.25,
  },
  funnelRates: {
    qrToView: 0.60,
    viewToSave: 0.30,
    saveToBookingStart: 0.20,
    bookingStartToComplete: 0.70,
  },
  // ... rest of configuration
};
```

## Scenario Comparison Table

| Scenario | Primary Audience | Areas | Conversion | Best For |
|----------|------------------|-------|------------|----------|
| Hotel Shibuya | Western travelers | Shibuya-focused | Moderate | Hotel partnerships |
| DMO Tokyo | Diverse tourists | All Tokyo | Moderate | City-wide coverage |
| Mall Shibuya | Asian shoppers | Shibuya mall | High | Retail partnerships |
| Info Center | Info-seekers | Broad Tokyo | High intent | Tourist services |

## Next Steps

- **[Data Models](./03-data-models-and-fields.md)**: Understand the data structures
- **[CLI Usage](./01-install-and-cli-usage.md)**: Generate data with scenarios
- **[Examples](../examples/commands.md)**: See scenario-specific examples
