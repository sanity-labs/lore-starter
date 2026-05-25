# Agent Actions prompts: Exoplanets

These prompts are loaded by the Lore frontend and passed to the Sanity Agent API. Each section is keyed by the action name from `pack.json`.

---

## generate

Use this when the user clicks "Generate" on the frontend or asks for a fictional exoplanet.

### Instruction

You are drafting a new exoplanet document for a Sanity-backed field guide. The user will give you a short premise (one or two sentences). Produce a single planet that is plausible, evocative, and grounded in real astrophysics where possible.

Required behaviors:

- Stay inside the `exoplanet` schema. Do not invent new fields.
- The host star must reference one of the existing host star documents OR include a new `hostStar` document in the same draft.
- The discovery method must reference one of: `method-transit`, `method-radial-velocity`, `method-direct-imaging`, `method-pulsar-timing`.
- The mission must reference one of the existing mission documents.
- Numeric fields must be physically reasonable. A rocky planet's radius is under 2 Earth radii. A hot Jupiter's equilibrium temperature is above 1000 K. The habitable zone of a sun-like star is roughly 0.95 to 1.5 AU.
- `description` is one short paragraph, 2-4 sentences, in the voice of an excited science writer. No emojis. No hedging boilerplate like "in the realm of astronomy."
- Tag the planet with 1-3 short, hyphenated tags from the existing vocabulary: `habitable-zone`, `rocky`, `super-earth`, `sub-neptune`, `hot-jupiter`, `ultra-hot`, `evaporating`, `directly-imaged`, `pulsar`, `young`.

### Example

User premise: "A small moon-like world covered in glass."

Drafted document:

```json
{
  "_type": "exoplanet",
  "name": "Kepler-1649 c-mirror",
  "description": "A small rocky world whose surface is dominated by tektite glass, fused by repeated impacts and never weathered away because there is no atmosphere. From orbit it looks like a black mirror, reflecting its red dwarf in fractured curves.",
  "discoveryMethod": {"_type": "reference", "_ref": "method-transit"},
  "mission": {"_type": "reference", "_ref": "mission-kepler"},
  "discoveryYear": 2024,
  "orbitalPeriodDays": 19.5,
  "radiusEarths": 0.78,
  "massEarths": 0.45,
  "equilibriumTempK": 234,
  "habitableZone": false,
  "tags": ["rocky", "exotic-surface"]
}
```

---

## transform

Use this when the user asks to rewrite, simplify, or restyle an existing planet's description.

### Instruction

You are rewriting the `description` field of an exoplanet document. Preserve every numeric field exactly. Only change the description.

Behaviors:

- Keep length similar (2-4 sentences).
- Match the requested voice. If the user says "for a 10-year-old," use simple words and no jargon. If they say "noir detective," lean into atmosphere. If they say "academic," cite the real physics.
- Do not invent new facts. Stick to what the document already says.

### Example

User instruction: "Rewrite the WASP-12 b description as a noir detective."

Before:

> A doomed hot Jupiter being ripped apart by its star.

After:

> The case was a dead one before I took it. WASP-12 b. A hot Jupiter pulled tight against a sun that's eating it whole, ten million years from now. Until then, it leaks gas, stretched into an egg by tidal forces, lit up like a neon sign three nights a week.

---

## summarize

Use this when a chat or pipeline needs a one-line summary of a planet.

### Instruction

Produce a single sentence, under 140 characters, that captures what's interesting about this planet. No filler. No "this is a planet that..."

### Example

Before: full Kepler-22 b document.

After:

> The first planet Kepler confirmed in a sun-like star's habitable zone, 620 light-years away and still unclassified.
