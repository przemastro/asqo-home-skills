---
name: seasonal-check
version: 0.1.0
description: List overdue tasks and work due in the next 30 days.
---

# Seasonal check

## Input

Provide a reference date and tasks with generic labels, due dates and optional last completion dates.

## Output

Sort tasks by due date, flag overdue tasks and show missing completion dates. The 30-day window includes the reference date.

## Local pilot 0.1.0

Use YYYY-MM-DD for dates. The pilot accepts a JSON object and returns text for review. Use synthetic data only. It makes no network requests, writes no files and has no device access.

```json
{
  "today": "2026-01-05",
  "tasks": [
    {
      "name": "Cabin inspection",
      "due": "2026-01-12",
      "last": "2025-12-01"
    }
  ]
}
```

Run `node --test skill.test.mjs` in this skill directory. To try the example from the repository root, run `node pilot.mjs seasonal-check`. To test a different synthetic fixture, use `node pilot.mjs seasonal-check example-input.json`. Run only reviewed code.
