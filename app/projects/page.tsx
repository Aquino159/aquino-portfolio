const projects = [
  {
    name: 'Linis', icon: '🏠', color: '#4a7c4a',
    tagline: 'Business website for a cleaning service with an eco mission',
    description: 'A business website for a house cleaning service. What makes Linis special is its environmental initiative — for every 100 successful house cleanings, the company also performs an environmental clean-up activity, giving back to nature.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    highlights: ['Business booking/inquiry interface', 'Eco-initiative: 100 cleanings = 1 environment clean-up', 'Responsive design for all devices'],
    status: 'Completed',
  },
  {
    name: 'CCSE EED', icon: '🛒', color: '#2d4a2d',
    tagline: 'Online ordering system for CCSE department products',
    description: 'CCSE Economic Enterprise Development is an online ordering platform for students of CCSE at PLSP. It allows students to order department products without physically going to school and without filling out a new form every single time.',
    tech: ['HTML', 'CSS', 'JavaScript', 'C#'],
    highlights: ['Student profile saving — no re-filling forms', 'Online product catalog for CCSE goods', 'Order management for the department'],
    status: 'Completed',
  },
]

export default function Projects() {
  return (
    <div className="section">
      <p className="section-subtitle">Things I&apos;ve built</p>
      <h1 className="section-title">My Projects</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
        {projects.map((p, i) => (
          <div key={p.name} className="card fade-in" style={{ borderLeft: `5px solid ${p.color}`, animationDelay: `${i * 0.15}s` }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '2rem', alignItems: 'start' }}>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: 160 }}>
                <span style={{ fontSize: '3rem' }}>{p.icon}</span>
                <h2 style={{ fontSize: '1.7rem' }}>{p.name}</h2>
                <p style={{ color: 'var(--text-light)', fontStyle: 'italic', fontSize: '0.9rem' }}>{p.tagline}</p>
                <span style={{ display: 'inline-block', background: 'var(--dew)', border: '1px solid var(--sage)', color: 'var(--moss)', fontSize: '0.8rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: 50 }}>✅ {p.status}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <p style={{ color: 'var(--text-mid)', lineHeight: 1.8 }}>{p.description}</p>
                <div>
                  <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Key Features</h3>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {p.highlights.map(h => (
                      <li key={h} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-mid)' }}><span>🌱</span>{h}</li>
                    ))}
                  </ul>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {p.tech.map(t => (
                    <span key={t} style={{ background: 'linear-gradient(135deg, var(--forest), var(--moss))', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: 50 }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card fade-in fade-in-delay-3" style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--dew)' }}>
        <span style={{ fontSize: '1.5rem' }}>🌱</span>
        <p style={{ color: 'var(--text-mid)', fontStyle: 'italic' }}>More projects are in the works! I&apos;m always learning and building new things.</p>
      </div>
    </div>
  )
}