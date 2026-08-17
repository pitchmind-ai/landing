import { useState, useEffect } from 'react'

interface Props {
  images: string[]
  interval?: number
}

export default function RotatingScreenshots({ images, interval = 3000 }: Props) {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (images.length <= 1) return
    const t = setInterval(() => {
      setVisible(false)
      setTimeout(() => {
        setCurrent(i => (i + 1) % images.length)
        setVisible(true)
      }, 350)
    }, interval)
    return () => clearInterval(t)
  }, [images.length, interval])

  return (
    <div className="rotating-wrap">
      <div className={`rotating-img-container ${visible ? 'visible' : 'hidden'}`}>
        <img
          src={images[current]}
          alt="PitchMind AI screenshot"
          className="rotating-img"
        />
      </div>
      {images.length > 1 && (
        <div className="rotating-dots">
          {images.map((_, i) => (
            <div key={i} className={`rotating-dot ${i === current ? 'active' : ''}`} />
          ))}
        </div>
      )}
    </div>
  )
}
