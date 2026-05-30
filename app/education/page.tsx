const education = [
  {
    icon: '🎓', year: '2023 – Present', status: 'Currently Enrolled',
    degree: 'Bachelor of Science in Information Technology',
    institution: 'Pamantasan ng Lungsod ng San Pablo (PLSP)',
    location: 'San Pablo City, Laguna',
    description: 'Pursuing a degree in Information Technology, building skills in software development, networking, database management, and systems analysis. Actively involved in department projects and activities.',
  },
  {
    icon: '📜', year: '2023', status: 'Passed',
    degree: 'NCII – Computer System Servicing',
    institution: 'TESDA', location: 'Philippines',
    description: 'National Certificate II in Computer System Servicing. Demonstrated competency in installing and configuring hardware and software, performing preventive maintenance, and troubleshooting systems.',
  },
]

export default function Education() {
  return (
    <div className="section">
      <p className="section-subtitle">My academic journey</p>
      <h1 className="section-title">Educational Background</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
        {education.map((e, i) => (
          <div key={e.degree} className="card fade-in" style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '1.5rem', borderLeft: i === 0 ? '4px solid var(--fern)' : '4px solid var(--sage)', animationDelay: `${i * 0.15}s` }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, var(--forest), var(--moss))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', boxShadow: '0 4px 16px rgba(45,74,45,0.2)' }}>{e.icon}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
                <h2 style={{ fontSize: '1.25rem', flex: 1 }}>{e.degree}</h2>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: 50, background: e.status === 'Passed' ? 'var(--dew)' : 'linear-gradient(135deg,var(--forest),var(--moss))', border: e.status === 'Passed' ? '1px solid var(--sage)' : 'none', color: e.status === 'Passed' ? 'var(--moss)' : 'white' }}>{e.status}</span>
              </div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>🏫 {e.institution} · {e.location}</p>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>📅 {e.year}</p>
              <p style={{ color: 'var(--text-mid)', lineHeight: 1.8, fontSize: '0.95rem' }}>{e.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}