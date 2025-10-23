const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export interface Feed {
  id: string
  text: string
  images: string[]
  createdAt?: string
}

export interface Comment {
  id: string
  text: string
  createdAt?: string
}

// Fetch feeds with pagination
export const getFeeds = async (page = 1, limit = 10): Promise<Feed[]> => {
  const res = await fetch(`${API_URL}/feeds?page=${page}&limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch feeds')
  return res.json()
}

// Create a new feed
export const createFeed = async (text: string, images: File[]): Promise<Feed> => {
  const formData = new FormData()
  formData.append('text', text)
  images.forEach(img => formData.append('images', img))

  const res = await fetch(`${API_URL}/feeds`, {
    method: 'POST',
    body: formData,
  })
  if (!res.ok) throw new Error('Failed to create feed')
  return res.json()
}

// Fetch comments for a feed
export const getComments = async (feedId: string): Promise<Comment[]> => {
  const res = await fetch(`${API_URL}/feeds/${feedId}/comments`)
  if (!res.ok) throw new Error('Failed to fetch comments')
  return res.json()
}

// Add comment
export const addComment = async (feedId: string, text: string): Promise<Comment> => {
  const res = await fetch(`${API_URL}/feeds/${feedId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  if (!res.ok) throw new Error('Failed to add comment')
  return res.json()
}

// Report a feed
export const reportFeed = async (feedId: string): Promise<void> => {
  const res = await fetch(`${API_URL}/feeds/${feedId}/report`, { method: 'POST' })
  if (!res.ok) throw new Error('Failed to report feed')
}
