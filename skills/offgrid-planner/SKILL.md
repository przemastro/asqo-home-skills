---
name: offgrid-planner
version: 0.1.0
description: Compare energy demand scenarios and reserve margins.
---
# offgrid-planner

Compare energy demand scenarios and reserve margins. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Compare the energy needed for each load scenario in kWh. With a fresh battery reading, estimate energy available above the reserve after losses and show balances with and without a supplied solar forecast. These totals exclude peak power, device limits and timing. Use generic labels only.

## Synthetic example

```json
{
  "baseKWh": 0.5,
  "usableKWh": 5,
  "socPct": 80,
  "reservePct": 20,
  "efficiency": 0.9,
  "fresh": true,
  "solarNetKWh": 0.5,
  "variants": [
    {
      "name": "800 W",
      "loads": [
        {
          "watts": 800,
          "hours": 3
        }
      ]
    },
    {
      "name": "2 × 500 W",
      "loads": [
        {
          "watts": 500,
          "hours": 3
        },
        {
          "watts": 500,
          "hours": 3
        }
      ]
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
