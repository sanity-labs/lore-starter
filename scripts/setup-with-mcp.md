# Lore setup playbook (MCP-first)

Any MCP-compatible agent can run this playbook to stand up a Lore project. No local Studio install. No `sanity init`. Just MCP calls.

Tested with: Claude on the web (Sanity MCP enabled), Claude Code, Cursor, Replit Agent.

## Inputs the agent needs

Ask the user for these before starting:

1. **Pack name.** One of: `exoplanets`, `board-games`, `plants`, `sci-fi-books`, `npm`, `cocktails`.
2. **Project name.** Free text. Default: `lore-<pack>-<short hash>`.
3. **Frontend URL.** Where they'll host the Next.js app. Default: `http://localhost:3000`. Add the Replit URL or production URL once known.

## Step 1: Verify auth

Call `whoami()`. If the response includes an authenticated user, proceed. If not, tell the user to authenticate with Sanity in their MCP client.

## Step 2: Pick organization

Call `list_organizations()`.

- If exactly one organization, use it.
- If multiple, list them to the user and ask which one to use.
- Capture `organizationId`.

## Step 3: Create the project

Call `create_project({ displayName: <project name>, organizationId })`.

Capture from the response:
- `projectId`
- `dataset` (default `production`)

## Step 4: Allow CORS for the frontend

Call `add_cors_origin({ projectId, origin: <frontend URL>, allowCredentials: true })`.

If the user provided multiple URLs (e.g., `localhost:3000` and a Replit URL), call this once per origin.

## Step 5: Deploy the schema

1. Open `packs/<pack>/schema/index.ts`.
2. The file exports `schemaTypes`, an array of `defineType` results.
3. Pass that array to `deploy_schema({ projectId, dataset, workspaceName: 'default', types: schemaTypes })`.

If the call returns "schema already exists at this address," the user already has a Lore project. Ask if they want to overwrite or use a different `workspaceName`.

## Step 6: Deploy the Studio

Call `deploy_studio({ projectId, dataset, workspaceName: 'default' })`.

Capture `studioUrl` from the response. This is the hosted Studio. Format is typically `<project>.sanity.studio`.

## Step 7: Seed the content

1. Open `packs/<pack>/dataset/seed.json`.
2. The file is an array of documents shaped to match the pack's schema.
3. Pass the array to `create_documents_from_json({ projectId, dataset, documents })`.
4. The response returns the created document IDs (all drafts).

## Step 8: Publish the seeded content

Call `publish_documents({ projectId, dataset, ids: <ids from step 7> })`.

The content is now live in the Content Lake and reachable by the frontend.

## Step 9: Hand back the env vars

Print to the user, formatted as a copyable block:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=<projectId>
NEXT_PUBLIC_SANITY_DATASET=<dataset>
NEXT_PUBLIC_SANITY_API_VERSION=2024-12-01
SANITY_API_TOKEN=<created from sanity.io/manage>
LORE_PACK=<pack name>
```

Note for the user:
- `SANITY_API_TOKEN` is required for Agent API calls from the frontend. Tell them to create one at https://sanity.io/manage (Editor role is enough for Agent API). Do not generate this via the MCP unless they ask.
- The hosted Studio is at `<studioUrl>` (from step 6).
- The frontend is in `frontend/`. Run `pnpm install && pnpm dev` or deploy to Replit.

## Re-running the playbook

The user may re-run after schema changes. Skip steps 1-4. Re-run step 5 (`deploy_schema`) and step 6 (`deploy_studio` so the hosted Studio picks up the new types). Skip 7-8 unless the pack changed and they want fresh seed.

## Failure modes the agent should handle gracefully

- **No org access.** Tell the user to accept their org invite or create one at sanity.io.
- **Project quota exceeded.** Tell the user. Suggest archiving an unused project.
- **Schema validation error from `deploy_schema`.** Print the error, point to the offending type in `packs/<pack>/schema/`. Do not retry blindly.
- **Seed validation error from `create_documents_from_json`.** Print which document failed. Suggest opening the schema for that type and the seed entry side-by-side.
- **CORS not propagated.** Wait a few seconds and tell the user to refresh. Do not call `add_cors_origin` repeatedly.

## What the agent should NOT do

- Do not write any files to the user's repo during setup. The repo is already shaped. You're only making MCP calls.
- Do not call `deploy_schema` with a schema other than the one in the chosen pack.
- Do not seed more than the pack ships. The pack curator picked the seed size for a reason.
- Do not call `unpublish_documents`, `discard_drafts`, or `version_discard` during setup. These are operator tools.
