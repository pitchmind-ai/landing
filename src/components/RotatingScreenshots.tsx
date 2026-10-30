import { useState } from 'react'

interface Props {
  images: string[]
  label: string
}

export default function RotatingScreenshots({ images, label }: Props) {
  const [current, setCurrent] = useState(0)
  if (images.length === 0) return null
  const selected = current % images.length

  return (
    <section className="rotating-wrap" aria-label={`${label} screenshots`}>
      <div className="rotating-img-container">
        <img
          src={images[selected]}
          alt={`${label}, screenshot ${selected + 1} of ${images.length}`}
          className="rotating-img"
        />
      </div>
      {images.length > 1 && (
        <div className="rotating-controls">
          <button type="button" onClick={() => setCurrent((selected - 1 + images.length) % images.length)}>
            Previous
          </button>
          <div className="rotating-dots" role="group" aria-label="Choose screenshot">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`rotating-dot ${index === selected ? 'active' : ''}`}
                aria-label={`Show screenshot ${index + 1} of ${images.length}`}
                aria-pressed={index === selected}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>
          <button type="button" onClick={() => setCurrent((selected + 1) % images.length)}>
            Next
          </button>
        </div>
      )}
    </section>
  )
}
