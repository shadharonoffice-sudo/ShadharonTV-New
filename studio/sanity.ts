
import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'ivltg9o7',
  dataset: 'production',
  apiVersion: '2026-11-30',
  useCdn: true,
})
