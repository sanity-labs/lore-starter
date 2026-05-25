# The Sanity + Replit Builder Challenge

Pick a domain you actually care about. Ask an agent to build the backend. Ship something you'd send to your group chat.

## What you're building

Lore is a starter for AI content apps. Pick a dataset pack (exoplanets, board games, plants, sci-fi books, npm packages, or cocktails), and you get:

- A hosted Sanity Studio, deployed for you by an agent. No CLI install. No `sanity init`.
- A Next.js frontend, ready to run on Replit.
- Agent API wired up to generate, transform, and summarize entries.
- Agent Context wired up so visitors can chat with your content.
- A real, seeded dataset on day one.

The point of the challenge: ship something that earns attention. The starter handles the boring parts.

## Three ways to start

### 1. From Claude on the web

Open Claude, make sure the Sanity MCP is connected, and paste:

```
Set up a Lore project with the exoplanets pack. Read the playbook at
https://github.com/sanity-labs/lore/blob/main/scripts/setup-with-mcp.md
and execute the MCP calls in order. When you're done, give me:

1. The hosted Studio URL.
2. The env vars I need to put in a Next.js frontend.
3. A confirmation that the seed data is published.
```

Watch the agent stand up a Sanity project, deploy the schema, deploy the Studio, and seed it. Two minutes, three at most.

Swap `exoplanets` for any other pack name.

### 2. From Replit

[![Run on Replit](https://replit.com/badge/github/sanity-labs/lore)](https://replit.com/new/github/sanity-labs/lore)

Click the button. Replit forks the repo. Open Replit Agent and say:

> Run the Lore setup playbook with the exoplanets pack.

The agent runs the same MCP calls, then drops the env vars into Replit Secrets and starts the frontend.

### 3. From Cursor or Claude Code

```bash
# One-time MCP setup, if you haven't done it before
npx sanity@latest mcp configure

# Then in your editor, ask:
# "Run the Lore setup playbook with the exoplanets pack."
```

## Pick a pack

| Pack | What's in it |
|---|---|
| `exoplanets` | 500+ confirmed worlds from NASA. Host stars, discovery methods, habitable zones. |
| `board-games` | Top games from BoardGameGeek with designers, mechanics, and categories. |
| `plants` | A curated subset of the USDA PLANTS database with habit, region, and uses. |
| `sci-fi-books` | Classic and modern science fiction from OpenLibrary. Authors, awards, themes. |
| `npm` | Top 500 npm packages with metadata, downloads, and dependency graphs. |
| `cocktails` | TheCocktailDB recipes with ingredients, glassware, and methods. |

Want a different domain? Packs are PRs. See the [contract](https://github.com/sanity-labs/lore/blob/main/packs/README.md).

## Three things to try once you're up

1. **Publish something.** Open the hosted Studio at `<your-project>.sanity.studio`. Edit a seeded entry. Publish it. Watch it render on your Replit URL.
2. **Generate an entry.** Click the Generate button on the frontend. Type a prompt. Watch Agent API draft a new entry that matches your schema.
3. **Chat with your content.** Open the chat sidebar. Ask a question. Watch Agent Context answer from the seeded data.

If you hit all three in under fifteen minutes, you're in good shape to ship a remix.

## Remix ideas worth a submission

- **Add a comparison page.** Two entries side by side. Bonus: an Agent Action that writes the comparison narrative.
- **Swap the frontend.** Throw away the web app. Build a Discord or Slack bot that uses Agent Context as its brain.
- **Add a publish pipeline.** Sanity Functions that auto-tag, translate, or summarize on publish.
- **Add a new pack.** Pick a domain not on the list. Open a PR. Bonus prize.

## How to submit

Post on social with `#SanityReplitBuild` and include:

1. Your live Replit URL.
2. A 60-to-90-second Loom showing the three "ahas": publish, generate, chat.
3. One sentence on what's interesting about your remix.

Submissions open <date>. Judging closes <date>.

## Prizes

[Prize list goes here once locked.]

## Questions

**Do I need a Sanity account?** Yes, free tier is enough for the challenge. The setup playbook creates the project for you.

**Do I need to pay for Replit?** No, the free tier runs Lore fine. Deployments need a paid plan.

**Can I use a different host?** Yes. The frontend is plain Next.js. Vercel, Netlify, Render, anywhere.

**Can I use a different agent?** Yes. The setup playbook works with any MCP-compatible agent: Claude on the web, Claude Code, Cursor, Replit Agent, Lovable, v0.

**Can I bring my own data?** Yes. Skip the seed step in the playbook, or write your own pack and seed.

**What gets judged?** Quality of the build, originality of the remix, and the Loom. We're not measuring code golf.

## Source

Repo: [sanity-labs/lore](https://github.com/sanity-labs/lore)
Playbook: [scripts/setup-with-mcp.md](https://github.com/sanity-labs/lore/blob/main/scripts/setup-with-mcp.md)
Pack contract: [packs/README.md](https://github.com/sanity-labs/lore/blob/main/packs/README.md)
