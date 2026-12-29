---
name: energy-balance
version: 0.1.0
description: Compare generation and consumption over the same dates in kWh.
---

# Energy balance

## Input

Supply one record per date. Specify kWh and include the generated and used energy when available.

## Output

Sum generation and consumption for days with both readings. Report the difference and list incomplete days. Battery charge remains unknown.

## Local pilot 0.1.0

Use YYYY-MM-DD for dates. The pilot accepts a JSON object and returns text for review. Use synthetic data only. It makes no network requests, writes no files and has no device access.

```json
{
  "days": [
    {
      "date": "2026-01-05",
      "unit": "kWh",
      "generated": 3.5,
      "used": 4
    },
    {
      "date": "2026-01-12",
      "unit": "kWh",
      "used": 3
    }
  ]
}
```

Run `node --test skill.test.mjs` in this skill directory. To try the example from the repository root, run `node pilot.mjs energy-balance`. To test a different synthetic fixture, use `node pilot.mjs energy-balance example-input.json`. Run only reviewed code.
