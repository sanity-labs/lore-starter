import {createClient} from '@sanity/client'

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production'
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '2024-12-01'

if (!projectId) {
  // eslint-disable-next-line no-console
  console.warn(
    'NEXT_PUBLIC_SANITY_PROJECT_ID is not set. Run the setup playbook to create a Sanity project.',
  )
}

/** Public read-only client. Safe to import in server components. */
export const sanityClient = createClient({
  projectId: projectId ?? 'missing-project-id',
  dataset,
  apiVersion,
  useCdn: false,
})

/** Write client. Requires SANITY_API_TOKEN. Only for server use. */
export function writeClient() {
  const token = process.env.SANITY_API_TOKEN
  if (!token) {
    throw new Error('SANITY_API_TOKEN is required for Agent API calls.')
  }
  return createClient({
    projectId: projectId ?? 'missing-project-id',
    dataset,
    apiVersion,
    token,
    useCdn: false,
  })
}
