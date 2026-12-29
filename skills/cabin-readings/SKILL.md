---
name: cabin-readings
version: 0.1.0
description: Review timestamped sensor readings and flag stale data.
---
# cabin-readings

Review timestamped sensor readings and flag stale data. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Keep the latest reading for each source and metric. Use generic source labels and timestamps with explicit time zones. Flag readings older than maxHours (24 by default). Supported metrics are soc (%), pv and load (W), temperature (°C) and snow (cm). No devices are queried or controlled.

## Synthetic example

```json
{
  "asOf": "2026-01-03T08:00:00Z",
  "readings": [
    {
      "at": "2026-01-01T10:00:00Z",
      "source": "Inverter",
      "metric": "soc",
      "value": 70
    },
    {
      "at": "2026-01-03T07:00:00Z",
      "source": "Sensor",
      "metric": "temperature",
      "value": -4
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
