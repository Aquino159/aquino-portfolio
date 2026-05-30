"use client"
import Image from 'next/image'

const photos = [
  { id: 1, src: '/gallery/me.png', category: 'me' },
  { id: 2, src: '/gallery/maynkrap.png', category: 'Gaming' },
  { id: 3, src: '/gallery/porman.jpg', category: 'us' },
  { id: 4, src: '/gallery/meandbaby.png', category: 'Gaming' },
  { id: 5, src: '/gallery/lufus.jpg', category: 'Gaming' },
  { id: 6, src: '/gallery/jawhed.jpg', category: 'Food' },
  { id: 7, src: '/gallery/deathball.png', category: 'Food' },
  { id: 8, src: '/gallery/dragon.png', category: 'Food' },
]

const catEmoji: Record<string, string> = { Nature: '🌿', Gaming: '🎮', Food: '🍳', Life: '✨' }

export default function Gallery() {
  return (
    <div className="section">
      <p className="section-subtitle">A glimpse into my world</p>
      <h1 className="section-title">Gallery</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '1.25rem' }}>
        {photos.map((item, i) => (
          <div key={item.id} className="fade-in" style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', aspectRatio: '4/3', boxShadow: '0 4px 16px var(--shadow)', transition: 'transform 0.3s', animationDelay: `${i * 0.05}s` }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.03)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}>
            <Image
              src={item.src}
              alt={item.category}
              fill
              style={{ objectFit: 'cover' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}