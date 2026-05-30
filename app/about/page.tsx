export default function About() {
  return (
    <div className="section">
      <p className="section-subtitle">A little about me</p>
      <h1 className="section-title">About Me</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px,1fr))', gap: '1.5rem', marginTop: '2rem' }}>

        <div className="card fade-in fade-in-delay-1" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1rem' }}>
          <div style={{ width: 120, height: 120, borderRadius: '50%', background: 'linear-gradient(135deg, var(--forest), var(--fern))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display',serif", fontSize: '2.5rem', color: 'white', fontWeight: 700, border: '4px solid var(--mist)', boxShadow: '0 8px 32px rgba(45,74,45,0.25)' }}>IG</div>
          <h2 style={{ fontSize: '1.2rem' }}>Ineil Grenth S. Aquino</h2>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>🎓 BSIT Student · PLSP</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
            {['🌿 Nature Lover','🎮 Gamer','🍳 Cook','💻 Developer'].map(b => (
              <span key={b} style={{ background: 'var(--dew)', border: '1px solid var(--mist)', color: 'var(--text-mid)', fontSize: '0.8rem', fontWeight: 700, padding: '0.3rem 0.75rem', borderRadius: 50 }}>{b}</span>
            ))}
          </div>
        </div>

        <div className="card fade-in fade-in-delay-2" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.3rem' }}>Who I Am</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.8 }}>Hi! I&apos;m <strong>Ineil Grenth</strong> — a passionate BSIT student at <strong>Pamantasan ng Lungsod ng San Pablo (PLSP)</strong>. I genuinely enjoy learning new things, exploring technology, and connecting with the natural world.</p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.8 }}>I believe that every mistake is an opportunity to become stronger. That mindset drives how I approach challenges — whether it&apos;s debugging code, cooking a new recipe, or leveling up in a game.</p>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.8 }}>When I&apos;m not coding, you&apos;ll find me watching anime, gaming, going for walks in nature, or experimenting in the kitchen.</p>
          <h2 style={{ fontSize: '1.3rem', marginTop: '1rem' }}>My Philosophy</h2>
          <blockquote style={{ borderLeft: '3px solid var(--fern)', padding: '0.75rem 1.25rem', background: 'var(--dew)', borderRadius: '0 8px 8px 0', fontFamily: "'Caveat',cursive", fontSize: '1.3rem', color: 'var(--forest)', fontStyle: 'italic' }}>
            &ldquo;Mistakes make you stronger.&rdquo;
          </blockquote>
        </div>

        <div className="card fade-in fade-in-delay-3">
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>Quick Details</h2>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              ['📍','Location','San Pablo City, Laguna, PH'],
              ['🎓','Degree','Bachelor of Science in Information Technology'],
              ['🏫','School','Pamantasan ng Lungsod ng San Pablo (PLSP)'],
              ['📜','Certification','NCII — Computer System Servicing'],
              ['✉️','Email','aquinoineil@gmail.com'],
              ['📱','Contact','09764678556'],
            ].map(([icon,label,value]) => (
              <li key={label} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'var(--text-mid)', fontSize: '0.95rem' }}>
                <span>{icon}</span>
                <span><strong>{label}:</strong> {value}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </div>
  )
}