'use client'
import { useEffect, useState } from 'react'

type Props = { feedId: string }

export default function CommentList({ feedId }: Props) {
  const [comments, setComments] = useState<{ id: string; text: string }[]>([])
  const [text, setText] = useState('')

  useEffect(() => { fetchComments() }, [])

  const fetchComments = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/feeds/${feedId}/comments`)
    const data = await res.json()
    setComments(data)
  }

  const addComment = async () => {
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/feeds/${feedId}/comments`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, userId: 'test-user' })
    })
    setText('')
    fetchComments()
  }

  return (
    <div>
      <div>
        {comments?.map(c => <p key={c.id}>{c.text}</p>)}
      </div>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Add comment" />
      <button onClick={addComment}>Comment</button>
    </div>
  )
}
