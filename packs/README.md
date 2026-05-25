# Pack contract

A pack is a self-contained domain plug-in. It tells Lore what schema to deploy, what data to seed, what prompts to use, and what components to render.

This file is the contract. Read it before adding a pack.

## Directory shape

```
packs/<pack-name>/
├── pack.json                Manifest. Required.
├── README.md                Story of the data, what's interesting.
├── LICENSE-DATASET.md       License of the source data. Required.
├── schema/
│   ├── index.ts             Exports `schemaTypes`, the array passed to deploy_schema.
│   └── <type>.ts            One file per type. Uses `defineType`.
├── dataset/
│   ├── seed.json            Array of documents. Passed to create_documents_from_json.
│   └── fetch.ts             Refresh-from-source script. Not run at setup time.
├── prompts/
│   ├── agent-actions.md     Generate, Transform, Summarize prompts (with examples).
│   ├── agent-context.md     System prompt and few-shot examples for chat.
│   └── extend.md            Vibe-coding context for agents extending the pack.
├── components/
│   ├── EntryCard.tsx        List view.
│   ├── EntryDetail.tsx      Detail page.
│   └── EntryHero.tsx        Optional. Homepage feature.
└── skills/
    └── <pack-name>.skill    Optional. Zipped Claude skill for the domain.
```

## `pack.json` manifest

```json
{
  "name": "exoplanets",
  "displayName": "Exoplanets",
  "description": "Confirmed worlds from NASA's Exoplanet Archive.",
  "version": "0.1.0",
  "tagline": "Browse other worlds. Generate fictional ones. Chat with the stargazer.",
  "source": {
    "name": "NASA Exoplanet Archive",
    "url": "https://exoplanetarchive.ipac.caltech.edu/",
    "license": "Public Domain"
  },
  "primaryType": "exoplanet",
  "supportingTypes": ["hostStar", "discoveryMethod", "mission"],
  "rootRoute": "/worlds",
  "agentActions": {
    "generate": "prompts/agent-actions.md#generate",
    "transform": "prompts/agent-actions.md#transform"
  },
  "agentContext": {
    "promptPath": "prompts/agent-context.md",
    "displayName": "Ask the Stargazer"
  },
  "seedCount": 500,
  "themeColor": "#1a1f3a"
}
```

## Rules for a well-formed pack

1. **Schema deploys cleanly.** `deploy_schema` succeeds with no validation errors.
2. **Seed data deploys cleanly.** `create_documents_from_json` succeeds for every document in `seed.json`.
3. **Type names are namespaced.** No collision with the base or other packs.
4. **Components are pure renders.** No data fetching inside them. Pass props down.
5. **Prompts include examples.** Each prompt file shows an input and expected output.
6. **Dataset license is real and named.** No scraping under a paywall. No proprietary APIs without explicit terms.
7. **Seed size is under 5MB.** If the upstream dataset is bigger, curate a representative subset.

## How the loader uses a pack

- The **frontend** reads `LORE_PACK` from env at build time, imports the components from `packs/<name>/components/`, and reads the prompts at runtime for Agent API and Agent Context calls.
- The **setup playbook** (`scripts/setup-with-mcp.md`) reads `packs/<name>/schema/index.ts` and `packs/<name>/dataset/seed.json` and passes them to the MCP.

The base never imports pack files directly. Everything flows through the loader (`frontend/lib/pack.ts`) or the agent (via the playbook).

## Adding a pack: the short version

1. Copy `packs/_template/` to `packs/<your-pack>/`.
2. Fill in `pack.json`.
3. Write the schema in `schema/`.
4. Write `dataset/fetch.ts` and generate `dataset/seed.json`.
5. Write the three prompt files in `prompts/`.
6. Write or extend the three component files in `components/`.
7. Test with an agent: ask Claude or Replit Agent to run the setup playbook with your pack.
8. Open a PR.
