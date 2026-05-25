# Extending the Exoplanets pack

For agents (Claude, Replit Agent, Cursor) that have been asked to add features or new types to the pack. Read before making changes.

## How this pack is shaped

- `schema/index.ts` exports `schemaTypes`, an array of four `defineType` documents: `exoplanet`, `hostStar`, `discoveryMethod`, `mission`.
- `dataset/seed.json` is the seed. References use `_ref` against the `_id`s in the same file.
- `components/` exports three React components: `EntryCard`, `EntryDetail`, `EntryHero`. These render into the base frontend's slots.
- `prompts/agent-actions.md` and `prompts/agent-context.md` are read at runtime by the frontend.

## Common asks and where to make the change

### "Add a moon as a sub-document"

- Add a `moon` schema type in `schema/moon.ts` with fields for name, radius, orbital period, and a reference back to `exoplanet`.
- Register it in `schema/index.ts`.
- Re-run `deploy_schema` and `deploy_studio` (see `scripts/setup-with-mcp.md`).

### "Add a tab for atmosphere measurements"

- Add an `atmosphere` field to `exoplanet` as an array of measurement objects.
- Update `components/EntryDetail.tsx` to render the new field below the existing stats.
- Re-run `deploy_schema`.

### "Generate a new world from a prompt"

- Don't add a button. The frontend already has one.
- If the user wants a different generation style, edit `prompts/agent-actions.md` under `## generate`.

### "Add a new pack like exoplanets but for moons"

- Don't extend this pack. Create a new one under `packs/moons/` following `packs/README.md`.

## Don't do

- Don't rename the existing schema types. The seed and the components reference them by name.
- Don't change `slug` field options without running a content migration. Existing slugs depend on `source: 'name'`.
- Don't introduce dependencies on packages that aren't in the workspace catalog.
- Don't write to the seed file from the frontend. The seed is a starting point, not a database.
