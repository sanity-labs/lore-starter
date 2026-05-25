# Agent Instructions

This file teaches AI coding agents (Claude, Cursor, Replit Agent, v0, Lovable) how to work inside Lore. Read it before making changes.

## What Lore is

Lore is an MCP-first Sanity starter. There is **no local Studio**. The Studio is deployed to Sanity's hosted infrastructure via the MCP server at `https://mcp.sanity.io`. You — the agent — are the deployment tool.

## Architecture

```
lore/
├── frontend/                Next.js App Router. Visual Editing enabled. The only app Lore ships.
├── packs/                   Domain packs. Each is self-contained.
│   ├── README.md            The pack contract.
│   ├── _template/           Copy-paste starting point for new packs.
│   └── <pack-name>/
│       ├── pack.json
│       ├── schema/          TypeScript schema types (used by deploy_schema).
│       ├── dataset/         JSON seed data (used by create_documents_from_json).
│       ├── prompts/         Agent API + Agent Context + agent-extension prompts.
│       └── components/      Frontend render components.
├── scripts/
│   └── setup-with-mcp.md    The playbook you execute to stand a project up.
└── .replit                  Replit hosting config for the frontend.
```

## Setup playbook (the MCP-first flow)

When the user asks "set up Lore" or "scaffold the backend," run the playbook at `scripts/setup-with-mcp.md`. The short version:

1. `whoami()` — verify auth.
2. `list_organizations()` — let the user pick if they have more than one.
3. `create_project({ displayName, organizationId })` — returns `projectId` and a default dataset.
4. `add_cors_origin({ projectId, origin: <frontend URL> })` — for the frontend to read content.
5. Read `packs/<pack>/schema/index.ts`. Pass the exported schema types to `deploy_schema({ projectId, dataset, workspaceName, types })`.
6. `deploy_studio({ projectId, dataset, workspaceName })` — returns the hosted `studioUrl`.
7. Read `packs/<pack>/dataset/seed.json`. Pass the documents to `create_documents_from_json({ projectId, dataset, documents })`.
8. `publish_documents({ projectId, dataset, ids: [...] })` — make the seeded entries live.
9. Return to the user: `projectId`, `dataset`, `studioUrl`, and the env vars to paste into the frontend.

The full playbook covers error handling, idempotency, re-runs after schema changes, and how to handle existing projects.

## Rules for adding things

1. **Never instruct the user to run `sanity init` or `sanity dev`.** Those flows are not part of Lore. Use the MCP.
2. **Schema lives in `packs/<pack>/schema/`.** Each file exports a `defineType` result. `index.ts` exports the array.
3. **Seed data lives in `packs/<pack>/dataset/seed.json`.** An array of documents, ready for `create_documents_from_json`.
4. **Never touch another pack.** Packs are isolated. If you find yourself editing two, the change belongs in the base.
5. **Frontend components live in `packs/<pack>/components/`.** They are pure renders. No data fetching.
6. **Agent API calls go through `frontend/lib/agents/`.** Never call the Sanity client directly from a page.
7. **After schema changes, re-run `deploy_schema` then `deploy_studio`.** The hosted Studio needs to pick up the new types.

## Conventions

- Package manager: pnpm.
- Module type: ESM.
- Style: oxfmt. No semicolons. Single quotes. 100 char line.
- Env vars: see `.env.example`. The frontend reads `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`, and `SANITY_API_TOKEN` for write operations.
- No emojis in code or copy unless the user explicitly asks.

## What good looks like

A change is well-formed when:

1. Schema lives in the pack, not in the base.
2. `deploy_schema` succeeds and the hosted Studio reflects the change.
3. The frontend renders without warnings.
4. The pack's `seed.json` still imports cleanly.
5. Agent API calls still return drafts that validate against the schema.

## What to avoid

- Don't add a `studio/` workspace. There is no local Studio.
- Don't introduce new top-level workspaces without a strong reason.
- Don't hardcode project IDs, dataset names, or API tokens.
- Don't write Sanity code without checking the MCP rules first (`list_sanity_rules`, `get_sanity_rules`).
- Don't commit `.env.local`.

## Where to look first

- Need to set up a project? `scripts/setup-with-mcp.md`.
- Need to understand the schema? `packs/<pack>/schema/`.
- Need to add a page? `frontend/app/`.
- Need to call Agent API? `frontend/lib/agents/`.
- Need to add a pack? `packs/README.md`.
