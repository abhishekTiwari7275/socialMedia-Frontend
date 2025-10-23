// import React, { useRef } from 'react'

// type Props = { images?: string[]; text?: string; textBelow?: boolean }

// export default function ImageGrid({ images = [], text, textBelow = false }: Props) {
//   const scrollRef = useRef<HTMLDivElement | null>(null)

//   const scrollNext = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' })
//     }
//   }

//   const scrollPrev = () => {
//     if (scrollRef.current) {
//       scrollRef.current.scrollBy({ left: -300, behavior: 'smooth' })
//     }
//   }

//   return (
//     <div className="image-grid-container">
//       {!textBelow && text && <p className="feed-text">{text}</p>}

//       {images.length > 0 && (
//         <div className="slider-wrapper">
//           <button className="scroll-btn left" onClick={scrollPrev}>&lt;</button>
//           <div className="image-slider" ref={scrollRef}>
//             {images.map((src, idx) => (
//               <img
//                 key={idx}
//                 src={`${process.env.NEXT_PUBLIC_API_URL}/uploads/${src}`}
//                 alt={`img-${idx}`}
//                 className="slider-image"
//               />
//             ))}
//           </div>
//           <button className="scroll-btn right" onClick={scrollNext}>&gt;</button>
//         </div>
//       )}

//       {textBelow && text && <p className="feed-text">{text}</p>}

//       <style jsx>{`
//         .image-grid-container {
//           margin-bottom: 12px;
//         }

//         .feed-text {
//           margin-bottom: 8px;
//           font-size: 14px;
//           line-height: 1.4;
//         }

//         .slider-wrapper {
//           position: relative;
//           display: flex;
//           align-items: center;
//         }

//         .image-slider {
//           display: flex;
//           overflow-x: auto;
//           scroll-snap-type: x mandatory;
//           gap: 8px;
//           padding: 4px 0;
//           scrollbar-width: none; /* Firefox */
//         }
//         .image-slider::-webkit-scrollbar {
//           display: none; /* Chrome/Safari */
//         }

//         .slider-image {
//           flex: 0 0 auto;
//           width: 300px;
//           height: 300px;
//           object-fit: cover;
//           border-radius: 12px;
//           scroll-snap-align: start;
//         }

//         .scroll-btn {
//           position: absolute;
//           top: 50%;
//           transform: translateY(-50%);
//           background: rgba(0,0,0,0.4);
//           color: #fff;
//           border: none;
//           border-radius: 50%;
//           width: 32px;
//           height: 32px;
//           cursor: pointer;
//           font-weight: bold;
//           z-index: 2;
//         }
//         .scroll-btn.left { left: 4px; }
//         .scroll-btn.right { right: 4px; }
//       `}</style>
//     </div>
//   )
// }



'use client'
import React, { useRef } from 'react'
import Image from 'next/image'

type Props = { images?: string[]; text?: string; textBelow?: boolean }

export default function ImageGrid({ images = [], text, textBelow = false }: Props) {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const IMAGE_WIDTH = 300 // same as slider-image width

  const scrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: IMAGE_WIDTH, behavior: 'smooth' })
    }
  }

  const scrollPrev = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -IMAGE_WIDTH, behavior: 'smooth' })
    }
  }

  return (
    <div className="image-grid-container">
      {!textBelow && text && <p className="feed-text">{text}</p>}

      {images.length > 0 && (
        <div className="slider-wrapper">
          <button className="scroll-btn left" onClick={scrollPrev}>
            &lt;
          </button>
          <div className="image-slider" ref={scrollRef}>
            {images.map((src, idx) => (
              <Image
                key={idx}
                src={`${process.env.NEXT_PUBLIC_API_URL}/uploads/${src}`}
                alt={`img-${idx}`}
                width={IMAGE_WIDTH}
                height={300}
                className="slider-image"
              />
            ))}
          </div>
          <button className="scroll-btn right" onClick={scrollNext}>
            &gt;
          </button>
        </div>
      )}

      {textBelow && text && <p className="feed-text">{text}</p>}

      <style jsx>{`
        .image-grid-container {
          margin-bottom: 12px;
        }

        .feed-text {
          margin-bottom: 8px;
          font-size: 14px;
          line-height: 1.4;
        }

        .slider-wrapper {
          position: relative;
          width: ${IMAGE_WIDTH}px;
          margin: 0 auto;
        }

        .image-slider {
          display: flex;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          gap: 8px;
          scrollbar-width: none;
        }
        .image-slider::-webkit-scrollbar {
          display: none;
        }

        .slider-image {
          flex: 0 0 auto;
          border-radius: 12px;
          scroll-snap-align: start;
        }

        .scroll-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(0, 0, 0, 0.4);
          color: #fff;
          border: none;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          cursor: pointer;
          font-weight: bold;
          z-index: 2;
        }
        .scroll-btn.left {
          left: -16px;
        }
        .scroll-btn.right {
          right: -16px;
        }
      `}</style>
    </div>
  )
}
