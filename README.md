# Lore

> [!WARNING]
> **This repository is deprecated and not actively maintained.** For up-to-date information about Sanity's MCP server, see the [Sanity MCP documentation](https://www.sanity.io/docs/ai/mcp-server).

A starter for building AI apps with a real backend, built so an agent can scaffold the whole thing for you.

Pick a domain pack. Ask Claude (or Replit Agent, or Cursor) to set it up. In under five minutes you have a hosted Sanity Studio, seeded data, a Next.js frontend, Agent API and Agent Context wired in, and a URL to share.

Built for the Replit Builder Challenge.

## What's different about Lore

You don't install a CMS. An agent deploys one for you.

Sanity's MCP server now ships `deploy_schema` and `deploy_studio`. That means any MCP-compatible agent can stand up a hosted Studio bound to a schema, seed it with data, and hand you back a working URL. No `sanity init`. No local Studio dev server. No "what version of Node am I on."

You bring intent. The agent brings the Sanity backend.

## What you get

- A **hosted Sanity Studio** at `<your-project>.sanity.studio`, deployed by an agent.
- A **Next.js frontend** that runs on Replit (or anywhere) with Visual Editing.
- **Agent API** ready for Generate, Transform, and Summarize.
- **Agent Context** ready to power a chat over your structured content.
- A **dataset pack** of your choice, seeded with real data on first run.

## Pick a pack

You're not modeling content from scratch. Pick a domain you actually care about. Lore ships the schema, seed data, prompts, and frontend components.

| Pack | What it is |
|---|---|
| `exoplanets` | 5,000+ confirmed worlds from NASA. Host stars, discovery methods, habitable zones. |
| `board-games` | Top games from BoardGameGeek with designers, mechanics, and categories. |
| `plants` | A curated subset of the USDA PLANTS database with habit, region, and uses. |
| `sci-fi-books` | Classic and modern science fiction from OpenLibrary. Authors, awards, themes. |
| `npm` | Top 500 npm packages with metadata, weekly downloads, and dependency graphs. |
| `cocktails` | TheCocktailDB recipes with ingredients, glassware, and methods. |

Packs are PRs. See `packs/README.md` for the contract.

## Setup, three ways

### From Claude on the web

1. Open Claude with the Sanity MCP connected.
2. Paste:
   > Set up Lore with the exoplanets pack. Read the playbook at `scripts/setup-with-mcp.md` in `sanity-labs/lore` and run it.
3. Claude calls `create_project`, `deploy_schema`, `deploy_studio`, `create_documents_from_json`, and `publish_documents`. It returns the Studio URL and the env vars you need.
4. Deploy the frontend on Replit with those env vars. Done.

### From Replit

1. Click **Deploy on Replit** (link on lore.sanity.io).
2. Open Replit Agent and say: "Run the Lore setup playbook with the exoplanets pack."
3. The agent does the same MCP dance.
4. Frontend boots. You're live.

### From Cursor or Claude Code

1. `npx sanity@latest mcp configure` once, if you haven't.
2. Open the repo. Ask: "Set up Lore with the exoplanets pack."
3. The agent reads `scripts/setup-with-mcp.md` and executes.

## Extend it with AI

Lore is built to be remixable by agents. The repo ships an `AGENT.md` at the root with the conventions. Each pack ships its own context.

Try:

> "Add a comparison page that puts two exoplanets side by side."

> "Add an Agent Action that drafts a fictional discovery announcement."

> "Swap the exoplanets pack for the cocktails pack."

The agent should know where to put schema, where to wire actions, and which components to extend.

## The three pillars, in code

1. **Model your business.** Schema captures real relationships, not flat rows.
2. **Automate everything.** Agent API drafts entries from prompts. Functions take it further.
3. **Power anything.** One Content Lake. Frontend, chat, and any agent reach the same source.

## License

MIT. Dataset licenses vary by pack. See each pack's `LICENSE-DATASET.md`.
