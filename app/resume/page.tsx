export default function Resume() {
  return (
    <div className="section">
      <p className="section-subtitle">My professional summary</p>
      <h1 className="section-title">Resume / CV</h1>

      <div className="card fade-in" style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', paddingBottom: '2rem', borderBottom: '2px solid var(--mist)', flexWrap: 'wrap' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,var(--forest),var(--fern))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display',serif", fontSize: '1.8rem', color: 'white', fontWeight: 700, flexShrink: 0 }}>IG</div>
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Ineil Grenth S. Aquino</h2>
            <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>BSIT Student · Web Developer · NCII CSS Passer</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem', color: 'var(--text-mid)' }}>
              <span>✉️ aquinoineil@gmail.com</span>
              <span>📱 09764678556</span>
              <span>📍 San Pablo City, Laguna, PH</span>
            </div>
          </div>
        </div>

        {/* Objective */}
        <div style={{ paddingBottom: '2rem', borderBottom: '1px solid var(--mist)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>🎯 Objective</h3>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.8 }}>A motivated BSIT student at PLSP with hands-on experience in web development and computer system servicing. Passionate about building meaningful digital solutions and continuously growing through every challenge.</p>
        </div>

        {/* Education */}
        <div style={{ paddingBottom: '2rem', borderBottom: '1px solid var(--mist)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>🎓 Education</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div><strong>Bachelor of Science in Information Technology</strong><br /><span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Pamantasan ng Lungsod ng San Pablo (PLSP)</span></div>
            <span style={{ color: 'var(--fern)', fontWeight: 700, fontFamily: "'Playfair Display',serif" }}>2023 – Present</span>
          </div>
        </div>

        {/* Certifications */}
        <div style={{ paddingBottom: '2rem', borderBottom: '1px solid var(--mist)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>📜 Certifications</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div><strong>NCII – Computer System Servicing</strong><br /><span style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>TESDA</span></div>
            <span style={{ color: 'var(--fern)', fontWeight: 700, fontFamily: "'Playfair Display',serif" }}>2023</span>
          </div>
        </div>

        {/* Skills */}
        <div style={{ paddingBottom: '2rem', borderBottom: '1px solid var(--mist)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>⚡ Technical Skills</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {['C#','HTML','CSS','JavaScript','VS Code','Git','Next.js','Computer Servicing'].map(s => (
              <span key={s} style={{ background: 'var(--dew)', border: '1px solid var(--sage)', color: 'var(--text-mid)', fontSize: '0.85rem', fontWeight: 700, padding: '0.3rem 0.85rem', borderRadius: 50 }}>{s}</span>
            ))}
          </div>
        </div>

        {/* Projects */}
        <div style={{ paddingBottom: '2rem', borderBottom: '1px solid var(--mist)' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>🌐 Projects</h3>
          {[
            { name: 'Linis – House Cleaning Business Website', tech: 'HTML · CSS · JavaScript', year: '2024', desc: 'Business website with eco-initiative: every 100 cleanings triggers an environmental clean-up.' },
            { name: 'CCSE EED – Online Ordering System', tech: 'HTML · CSS · JavaScript · C#', year: '2024', desc: 'Online ordering platform for PLSP\'s CCSE department — no campus visits or repetitive forms needed.' },
          ].map(p => (
            <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ flex: 1 }}>
                <strong>{p.name}</strong><br />
                <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>{p.tech}</span>
                <p style={{ color: 'var(--text-mid)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{p.desc}</p>
              </div>
              <span style={{ color: 'var(--fern)', fontWeight: 700, fontFamily: "'Playfair Display',serif" }}>{p.year}</span>
            </div>
          ))}
        </div>

        {/* Download */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="#" className="btn btn-primary">📄 Download CV (PDF)</a>
          <p style={{ color: 'var(--text-light)', fontSize: '0.85rem', fontStyle: 'italic' }}>PDF coming soon! Reach out at aquinoineil@gmail.com in the meantime.</p>
        </div>

      </div>
    </div>
  )
}