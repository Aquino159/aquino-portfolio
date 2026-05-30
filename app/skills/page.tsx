const skills = [
  { category: 'Languages & Markup', icon: '💻', items: [
    { name: 'C#', level: 65, desc: 'Object-oriented programming, logic building' },
    { name: 'HTML', level: 85, desc: 'Semantic markup, page structure' },
    { name: 'CSS', level: 80, desc: 'Styling, layouts, responsive design' },
    { name: 'JavaScript', level: 70, desc: 'DOM manipulation, interactivity' },
  ]},
  { category: 'Tools & Tech', icon: '🛠️', items: [
    { name: 'VS Code', level: 85, desc: 'Primary code editor' },
    { name: 'Git', level: 60, desc: 'Version control basics' },
    { name: 'Next.js', level: 55, desc: 'React framework, file-based routing' },
  ]},
  { category: 'Other Skills', icon: '🌿', items: [
    { name: 'Computer Servicing', level: 90, desc: 'NCII Passer — hardware & software troubleshooting' },
    { name: 'Problem Solving', level: 80, desc: 'Analytical thinking, debugging' },
    { name: 'Teamwork', level: 85, desc: 'Collaborative project development' },
  ]},
]

export default function Skills() {
  return (
    <>
      <style>{`
        @keyframes grow { from{width:0} to{width:var(--pct)} }
      `}</style>
      <div className="section">
        <p className="section-subtitle">What I work with</p>
        <h1 className="section-title">My Skills</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
          {skills.map((cat, ci) => (
            <div key={cat.category} className="card fade-in" style={{ borderLeft: '4px solid var(--fern)', animationDelay: `${ci * 0.1}s` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
                <h2 style={{ fontSize: '1.3rem' }}>{cat.category}</h2>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '1.5rem' }}>
                {cat.items.map(skill => (
                  <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 700, color: 'var(--text-dark)' }}>{skill.name}</span>
                      <span style={{ fontFamily: "'Playfair Display',serif", color: 'var(--fern)', fontWeight: 600 }}>{skill.level}%</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>{skill.desc}</p>
                    <div style={{ height: 8, background: 'var(--mist)', borderRadius: 50, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${skill.level}%`, background: 'linear-gradient(to right, var(--moss), var(--fern))', borderRadius: 50, animation: 'grow 1s ease both' } as React.CSSProperties} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="card fade-in fade-in-delay-3" style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem', background: 'var(--dew)', border: '1px solid var(--sage)' }}>
          <span style={{ fontSize: '2rem' }}>🌱</span>
          <p style={{ color: 'var(--text-mid)', fontStyle: 'italic' }}>I&apos;m always growing! These are the tools I&apos;ve worked with so far, and I&apos;m continuously exploring new technologies. Every project teaches me something new.</p>
        </div>
      </div>
    </>
  )
}