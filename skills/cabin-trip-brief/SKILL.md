---
name: cabin-trip-brief
version: 0.1.0
description: Combine trip tasks and an energy forecast into an offline briefing.
---
# cabin-trip-brief

Combine trip tasks and an energy forecast into an offline briefing. The host provides authorized inputs. The isolated skill has no access to the network, devices or storage. It returns text for local review. Never supply credentials or include identifiers in examples.

## Input and limitations

Combine the supplied forecast for the trip date, readings, energy estimate and outstanding tasks due by that date. List each tool once and label missing information. Use generic tasks and omit locations, travel details and personal schedules.

## Synthetic example

```json
{
  "date": "2026-01-03",
  "weather": {
    "source": "Demo",
    "date": "2026-01-03",
    "summary": "Snow expected"
  },
  "tasks": [
    {
      "name": "Inspection",
      "due": "2026-01-02",
      "tools": [
        "flashlight"
      ]
    }
  ]
}
```

Run `node --test skill.test.mjs` from this directory.
