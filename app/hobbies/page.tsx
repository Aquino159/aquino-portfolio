const hobbies = [
  { icon: '🎮', name: 'Gaming', vibe: 'Adventure & Strategy', description: 'Gaming is my go-to way to unwind and challenge my mind. I love the strategy, storytelling, and worlds that games create. It\'s also where I discovered my love for technology.' },
  { icon: '🍜', name: 'Watching Anime', vibe: 'Stories & Art', description: 'Anime is more than entertainment — it\'s storytelling at its finest. I love the art, the characters, and the life lessons packed into every series.' },
  { icon: '💪', name: 'Working Out', vibe: 'Discipline & Health', description: 'I believe a healthy body supports a healthy mind. Working out keeps me disciplined, clear-headed, and energized for everything I do — including coding.' },
  { icon: '🍳', name: 'Cooking', vibe: 'Creativity & Flavor', description: 'Cooking is my creative outlet outside of tech. There\'s something satisfying about combining ingredients and producing something delicious — a lot like programming, honestly.' },
  { icon: '🚶', name: 'Walking in Nature', vibe: 'Peace & Reflection', description: 'Walking outdoors recharges me. The greenery, the fresh air, the quiet — it\'s where I do some of my best thinking. Nature has always been a source of calm and inspiration.' },
  { icon: '📺', name: 'Watching Shows', vibe: 'Entertainment & Chill', description: 'I enjoy a good show — whether it\'s something thrilling, funny, or thought-provoking. It\'s great to just sit back, relax, and get lost in a story.' },
]

export default function Hobbies() {
  return (
    <>
      <style>{`@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}`}</style>
      <div className="section">
        <p className="section-subtitle">Outside of coding</p>
        <h1 className="section-title">My Hobbies</h1>
        <div className="grid-3" style={{ marginTop: '2rem' }}>
          {hobbies.map((h, i) => (
            <div key={h.name} className="card fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', textAlign: 'center', alignItems: 'center', animationDelay: `${i * 0.1}s` }}>
              <span style={{ fontSize: '2.8rem', animation: 'float 4s ease-in-out infinite' }}>{h.icon}</span>
              <h2 style={{ fontSize: '1.2rem' }}>{h.name}</h2>
              <span style={{ background: 'var(--dew)', border: '1px solid var(--sage)', color: 'var(--moss)', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.7rem', borderRadius: 50 }}>{h.vibe}</span>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', lineHeight: 1.7, textAlign: 'left' }}>{h.description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}