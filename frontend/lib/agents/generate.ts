import {writeClient} from '../sanity/client'

/**
 * Calls Sanity Agent API's `generate` action to draft a new exoplanet
 * from a short user premise. The drafted document is created in the
 * `drafts.` prefix and will appear in the hosted Studio for review.
 *
 * Prompt source: `packs/exoplanets/prompts/agent-actions.md` (#generate).
 */
export async function generateExoplanet(premise: string) {
  if (!premise || premise.trim().length < 3) {
    throw new Error('Premise is too short.')
  }

  const client = writeClient()

  // The prompt below is a condensed inline version of the canonical
  // prompt in packs/exoplanets/prompts/agent-actions.md. When you edit
  // the markdown file, update this string too, or wire up a loader.
  const instruction = `
Draft a new exoplanet document for a Sanity-backed field guide.

Constraints:
- Stay inside the "exoplanet" schema. Do not invent new fields.
- Reference an existing host star, discovery method, and mission, or create
  reasonable new documents in the draft.
- Numbers must be physically plausible. Rocky planets are under 2 Earth radii.
  Hot Jupiters exceed 1000 K. Habitable zones depend on the host star.
- "description" is 2-4 sentences, evocative, present tense, no hedging.
- Pick 1-3 tags from: habitable-zone, rocky, super-earth, sub-neptune,
  hot-jupiter, ultra-hot, evaporating, directly-imaged, pulsar, young.

User premise: ${premise}
`.trim()

  // @ts-expect-error - agent.action API surface may vary by client version
  const result = await client.agent.action.generate({
    targetDocument: {operation: 'create', _type: 'exoplanet'},
    schemaId: '_.schemas.default',
    instruction,
  })

  return result
}
