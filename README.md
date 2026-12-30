# ASQO · Home

These pilots run locally on authorized input. The Hub verifies the exact revision and sample output before approval. A repository update alone grants no permission. Never commit personal reports or credentials.

## Skills

- [cabin-readings](skills/cabin-readings/SKILL.md) · 0.1.0
- [cabin-trip-brief](skills/cabin-trip-brief/SKILL.md) · 0.1.0
- [energy-balance](skills/energy-balance/SKILL.md) · 0.1.0
- [offgrid-planner](skills/offgrid-planner/SKILL.md) · 0.1.0
- [seasonal-check](skills/seasonal-check/SKILL.md) · 0.1.0

Run `node --test` for the synthetic test suite. For JSON pilots use `node pilot.mjs <skill-id>` to run a sample. The networking and input adapters live outside the isolated skill runtime.
