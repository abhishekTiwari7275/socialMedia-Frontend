'use client'
import { useState, useRef } from 'react'
import ImageCropper from '../../components/ImageCropper'

export default function CreateFeedPage() {
  const [text, setText] = useState('')
  const [images, setImages] = useState<Blob[]>([])
  const [submitting, setSubmitting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Add new images to the array
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return
    const newImages = Array.from(files)
    setImages(prev => [...prev, ...newImages])
    e.target.value = '' // reset input so same files can be selected again
  }

  const handleSubmit = async () => {
    if (!text.trim() && images.length === 0) {
      alert('Please add text or at least one image to create a feed.')
      return
    }

    setSubmitting(true)

    const formData = new FormData()
    formData.append('text', text)
    images.forEach(img => formData.append('images', img))

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/feeds/upload`, {
        method: 'POST',
        body: formData,
      })
      if (!res.ok) throw new Error('Upload failed')
      alert('Feed created!')
      setText('')
      setImages([])
    } catch (err) {
      console.error(err)
      alert('Failed to create feed')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="create-feed-container">
      <h2>Create Feed</h2>

      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Write something..."
        className="create-feed-textarea"
      />

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        multiple
        ref={fileInputRef}
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />

      {/* Single interactive button */}
      <button
        className="choose-image-btn"
        type="button"
        onClick={() => fileInputRef.current?.click()}
      >
        Choose Images
      </button>

      {/* Preview selected images */}
      {images.length > 0 && (
        <div className="selected-images">
          {images.map((img, idx) => (
            <img
              key={idx}
              src={URL.createObjectURL(img)}
              alt={`selected-${idx}`}
              className="selected-image"
            />
          ))}
        </div>
      )}

      <button
        className="submit-btn"
        onClick={handleSubmit}
        disabled={submitting}
      >
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
    </div>
  )
}
