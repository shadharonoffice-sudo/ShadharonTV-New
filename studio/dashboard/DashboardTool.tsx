import {useEffect, useState} from 'react'
import type {CSSProperties} from 'react'
import {useClient} from 'sanity'
import {IntentLink} from 'sanity/router'

// ড্যাশবোর্ড — মোট সংবাদ, Published, Draft, Trash-এর সংখ্যা ও সর্বশেষ সংবাদ

type Stats = {total: number; published: number; drafts: number; trash: number}
type Recent = {_id: string; title?: string; date?: string}

const COUNT_QUERY = `{
  "total": count(*[_type == "news" && !(_id in path("drafts.**")) && trashed != true]),
  "published": count(*[_type == "news" && !(_id in path("drafts.**")) && trashed != true]),
  "drafts": count(*[_type == "news" && _id in path("drafts.**")]),
  "trash": count(*[_type == "news" && trashed == true && !(_id in path("drafts.**"))])
}`

const RECENT_QUERY = `*[_type == "news" && !(_id in path("drafts.**")) && trashed != true]
  | order(publishedAt desc)[0...8]{_id, title, date}`

const box: CSSProperties = {
  border: '1px solid rgba(128,128,128,0.35)',
  borderRadius: 8,
  padding: '16px 20px',
  minWidth: 150,
}

export function DashboardTool() {
  const client = useClient({apiVersion: '2026-11-30'}).withConfig({perspective: 'raw'})
  const [stats, setStats] = useState<Stats | null>(null)
  const [recent, setRecent] = useState<Recent[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    client
      .fetch(COUNT_QUERY)
      .then(setStats)
      .catch((e: Error) => setError(e.message))
    client
      .fetch(RECENT_QUERY)
      .then(setRecent)
      .catch((e: Error) => setError(e.message))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const cards: [string, number | string][] = [
    ['মোট সংবাদ', stats ? stats.total : '…'],
    ['Published', stats ? stats.published : '…'],
    ['Draft', stats ? stats.drafts : '…'],
    ['Trash', stats ? stats.trash : '…'],
  ]

  return (
    <div style={{padding: 24, maxWidth: 900}}>
      <h1 style={{marginTop: 0}}>Shadharon TV — সংবাদ ড্যাশবোর্ড</h1>
      {error && <p style={{color: 'crimson'}}>ডেটা আনতে সমস্যা: {error}</p>}

      <div style={{display: 'flex', gap: 16, flexWrap: 'wrap', margin: '20px 0'}}>
        {cards.map(([label, value]) => (
          <div key={label} style={box}>
            <div style={{fontSize: 13, opacity: 0.7}}>{label}</div>
            <div style={{fontSize: 32, fontWeight: 700}}>{value}</div>
          </div>
        ))}
      </div>

      <h2>সর্বশেষ সংবাদ</h2>
      {recent.length === 0 && <p style={{opacity: 0.7}}>এখনো কোনো প্রকাশিত সংবাদ নেই।</p>}
      <ul style={{lineHeight: 2}}>
        {recent.map((item) => (
          <li key={item._id}>
            <IntentLink intent="edit" params={{id: item._id, type: 'news'}}>
              {item.title || 'শিরোনাম নেই'}
            </IntentLink>
            {item.date ? <span style={{opacity: 0.6}}> — {item.date}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  )
}
