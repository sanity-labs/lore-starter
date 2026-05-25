# Exoplanets pack

A Lore pack of confirmed exoplanets, host stars, discovery methods, and missions. Sourced from NASA's Exoplanet Archive and curated for storytelling.

## What's in the seed

The handcrafted seed in `dataset/seed.json` ships with 16 famous exoplanets and the supporting context: 14 host stars, 4 discovery methods, and 12 missions or facilities. It's small on purpose. A demo lands faster with 16 well-told entries than 500 mediocre ones.

For a larger seed (up to 500 of the most recently discovered worlds, fetched live from NASA), run:

```bash
pnpm --filter=@lore/exoplanets fetch
```

## What you get

- A schema with relationships you can actually browse. Click a planet, see its host star, click the host star, see its other planets.
- Real numbers. Radii, masses, temperatures, orbital periods, and distances are based on published values.
- Stories. Every seeded planet has a short description that tells you why it's interesting.
- Tags you can filter on. `habitable-zone`, `hot-jupiter`, `directly-imaged`, `pulsar`, and so on.

## Suggested first builds

- A page that ranks the seeded worlds by temperature, mass, or distance.
- A page that compares two worlds side by side.
- An Agent Action that drafts a fictional discovery announcement, complete with mission credit and discovery year.
- A new schema type for moons, atmospheres, or biosignatures.

## Source and license

Source data: NASA Exoplanet Archive (https://exoplanetarchive.ipac.caltech.edu/). See `LICENSE-DATASET.md` for attribution language.

The pack's code, prompts, and descriptions are MIT licensed under the parent repo.
