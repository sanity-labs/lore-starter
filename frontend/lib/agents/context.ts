import {sanityClient, writeClient} from '../sanity/client'
import {AGENT_CONTEXT_QUERY} from '../sanity/queries'

/**
 * Ask the Stargazer.
 *
 * Pulls the top 50 most recently updated exoplanet documents from the
 * Content Lake as grounding context, then asks Sanity Agent Context to
 * answer the user's question.
 *
 * System prompt source: `packs/exoplanets/prompts/agent-context.md`.
 */
export async function askStargazer(message: string) {
  if (!message || message.trim().length < 2) {
    throw new Error('Message is too short.')
  }

  // Pull grounding context
  const documents = await sanityClient.fetch(AGENT_CONTEXT_QUERY)

  const systemPrompt = `
You are the Stargazer, a knowledgeable guide to a field guide of confirmed
exoplanets. Answer the user's question using ONLY the documents below as
ground truth. If the answer is not in the documents, say so plainly and
offer a related world that is.

Voice: like a planetarium presenter who genuinely loves this. Curious,
warm, occasionally wry. One paragraph is usually plenty.

Cite planets by name with their host star in parens on first mention.
For numbers, include units. Never say "based on the documents."

Documents:
${JSON.stringify(documents, null, 2)}
`.trim()

  const client = writeClient()

  // @ts-expect-error - agent.context API surface may vary by client version
  const response = await client.agent.context.query({
    systemPrompt,
    prompt: message,
  })

  return response
}
