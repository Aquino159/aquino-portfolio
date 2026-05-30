import Link from 'next/link'

export default function Footer() {
  return (
    <footer style={{ background: 'linear-gradient(to bottom, var(--cream), var(--dew))', borderTop: '1px solid var(--mist)', padding: '3rem 2rem 2rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '1.5rem' }}>🌿</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontWeight: 700, color: 'var(--forest)' }}>Ineil Grenth S. Aquino</span>
          </div>
          <p style={{ color: 'var(--text-light)', fontStyle: 'italic', fontFamily: "'Caveat', cursive", fontSize: '1.05rem' }}>
            "Mistakes make you stronger." — Growing one line of code at a time.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem' }}>
          {[['/about','About'],['/projects','Projects'],['/skills','Skills'],['/contact','Contact'],['/resume','Resume']].map((l: any) => (
            <Link key={l[0]} href={l[0]} style={{ color: 'var(--text-mid)', fontSize: '0.9rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{l[1]}</Link>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1.5rem', borderTop: '1px solid var(--mist)', flexWrap: 'wrap', gap: '1rem' }}>
          <p style={{ color: 'var(--stone)', fontSize: '0.85rem' }}>© {new Date().getFullYear()} Ineil Grenth S. Aquino · BSIT Student @ PLSP</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="mailto:aquinoineil@gmail.com" style={{ fontSize: '1.3rem' }}>✉️</a>
            <a href="#" style={{ fontSize: '1.3rem' }}>🐱</a>
            <a href="#" style={{ fontSize: '1.3rem' }}>💼</a>
          </div>
        </div>

      </div>
    </footer>
  )
}