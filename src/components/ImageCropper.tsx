'use client'
import { useState } from 'react'
import ReactCrop, { Crop, PixelCrop } from 'react-image-crop'
import 'react-image-crop/dist/ReactCrop.css'

type Props = { onCropped: (blob: Blob | null) => void }

export default function ImageCropper({ onCropped }: Props) {
  const [src, setSrc] = useState<string | null>(null)
const [crop, setCrop] = useState<Crop>({
  unit: '%',
  width: 50,   // initial width
  height: 50,  // optional initial height
  x: 0,
  y: 0
})


  const fileToDataUrl = (file: File) => new Promise<string>((res, rej) => {
    const reader = new FileReader()
    reader.onload = () => res(String(reader.result))
    reader.onerror = rej
    reader.readAsDataURL(file)
  })

  const getCroppedImg = async (src: string, crop: any) => {
    const image = await loadImage(src)
    const canvas = document.createElement('canvas')
    const scaleX = image.naturalWidth / image.width
    const scaleY = image.naturalHeight / image.height
    canvas.width = crop.width * scaleX
    canvas.height = crop.height * scaleY
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(image, crop.x * scaleX, crop.y * scaleY, crop.width * scaleX, crop.height * scaleY, 0, 0, canvas.width, canvas.height)
    return new Promise<Blob | null>(resolve => canvas.toBlob(resolve))
  }

  const loadImage = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image()
    img.src = src
    img.onload = () => res(img)
    img.onerror = rej
  })

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setSrc(await fileToDataUrl(e.target.files[0]))
  }

  const handleCropComplete = async () => {
  if (src && crop.width != null && crop.height != null) {
    const blob = await getCroppedImg(src, crop)
    onCropped(blob)
    setSrc(null)
  }
}


  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      {src && <div>
<ReactCrop
  crop={crop}
  onChange={newCrop => setCrop(newCrop)}
  aspect={4 / 3}   // pass aspect ratio here
>
  <img src={src} alt="source" />
</ReactCrop>

        <button onClick={handleCropComplete}>Crop</button>
      </div>}
    </div>
  )
}
