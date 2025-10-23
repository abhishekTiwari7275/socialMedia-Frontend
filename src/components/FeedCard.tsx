'use client'
import ImageGrid from './ImageGrid'
import CommentList from './CommentList'
import { Feed } from '../types'

type Props = { feed: Feed }

export default function FeedCard({ feed }: Props) {
  const handleReport = async () => {
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/feeds/${feed.id}/report`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'test-user' })
      })
      if (!res.ok) throw new Error('Failed to report')
      alert('Reported!')
    } catch (err) {
      console.error(err)
      alert('Failed to report. Try again.')
    }
  }

  return (
    <div className="feed-card">
      <div className="feed-header">
        <div className="avatar" />

      </div>

      {feed.text && <p className="feed-text">{feed.text}</p>}

      {feed.images?.length > 0 && (
        <div className="feed-images">
          <ImageGrid images={feed.images} />
        </div>
      )}

      <div className="feed-actions">
        <button className="report-btn" onClick={handleReport}>Report</button>
      </div>

      <div className="feed-comments">
        <CommentList feedId={feed.id} />
      </div>
    </div>
  )
}
