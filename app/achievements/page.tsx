const achievements = [
  {
    icon: '📜', type: 'Certification', year: '2023',
    title: 'NCII Passer — Computer System Servicing',
    org: 'TESDA (Technical Education and Skills Development Authority)',
    description: 'Successfully passed the National Certificate II (NCII) in Computer System Servicing, demonstrating proficiency in hardware installation, software configuration, and system troubleshooting.',
  },
  {
    icon: '🌐', type: 'Project Achievement', year: '2024',
    title: 'Developed "Linis" Business Website',
    org: 'Personal / Academic Project',
    description: 'Successfully designed and developed the Linis website — a business platform for a house cleaning service that also features an environmental initiative. A milestone that sharpened my web development skills.',
  },
  {
    icon: '🛒', type: 'Project Achievement', year: '2024',
    title: 'Developed CCSE EED Online Ordering System',
    org: 'PLSP – CCSE Department',
    description: 'Co-developed the CCSE Economic Enterprise Development website — an online ordering platform that solved a real problem for CCSE students by letting them order products without campus visits or repetitive form filling.',
  },
]

export default function Achievements() {
  return (
    <div className="section">
      <p className="section-subtitle">Milestones along the way</p>
      <h1 className="section-title">Achievements & Awards</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
        {achievements.map((a, i) => (
          <div key={a.title} className="card fade-in" style={{ display: 'grid', gridTemplateColumns: '80px 1fr', gap: '1.5rem', borderLeft: '4px solid var(--fern)', animationDelay: `${i * 0.15}s` }}>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg, var(--forest), var(--fern))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', boxShadow: '0 4px 16px rgba(45,74,45,0.2)' }}>{a.icon}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span style={{ background: 'linear-gradient(135deg,var(--forest),var(--moss))', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '0.2rem 0.75rem', borderRadius: 50 }}>{a.type}</span>
                <span style={{ color: 'var(--text-light)', fontSize: '0.85rem' }}>📅 {a.year}</span>
              </div>
              <h2 style={{ fontSize: '1.2rem' }}>{a.title}</h2>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>🏢 {a.org}</p>
              <p style={{ color: 'var(--text-mid)', lineHeight: 1.8, fontSize: '0.95rem' }}>{a.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="card fade-in fade-in-delay-4" style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--dew)' }}>
        <span style={{ fontSize: '1.5rem' }}>🌱</span>
        <p style={{ color: 'var(--text-mid)', fontStyle: 'italic' }}>More achievements are on the way as I continue to grow, learn, and take on new challenges!</p>
      </div>
    </div>
  )
}