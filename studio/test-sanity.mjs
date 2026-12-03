
import { createClient } from '@sanity/client'

const client = createClient({
  projectId: 'ivltg9o7',
  dataset: 'production',
  apiVersion: '2026-11-30',
  useCdn: false,
})

const news = await client.fetch(
  '*[_type == "news"] | order(_createdAt desc)[0...5]{_id, title, slug, "category": category->title}'
)

console.log('Sanity News:', news)
