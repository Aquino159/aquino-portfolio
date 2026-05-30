export default function Contact() {
  return (
    <div className="section">
      <p className="section-subtitle">Let&apos;s connect</p>
      <h1 className="section-title">Contact Me</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem', marginTop: '2rem', alignItems: 'start' }}>

        <div className="card fade-in fade-in-delay-1" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h2 style={{ fontSize: '1.3rem' }}>Get In Touch</h2>
          <p style={{ color: 'var(--text-mid)', lineHeight: 1.7 }}>Whether you want to collaborate, ask questions, or just say hi — my inbox is always open. I&apos;ll get back to you as soon as I can! 🌿</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { icon: '✉️', label: 'Email', value: 'aquinoineil@gmail.com', href: 'mailto:aquinoineil@gmail.com' },
              { icon: '📱', label: 'Phone', value: '09764678556', href: undefined },
              { icon: '📍', label: 'Location', value: 'San Pablo City, Laguna, PH', href: undefined },
              { icon: '🐱', label: 'GitHub', value: 'github.com/ineilaquino', href: '#' },
            ].map(item => {
              const inner = (
                <>
                  <span style={{ fontSize: '1.4rem', flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' as const, letterSpacing: '0.06em', color: 'var(--text-light)' }}>{item.label}</span>
                    <span style={{ display: 'block', color: 'var(--text-dark)', fontSize: '0.9rem' }}>{item.value}</span>
                  </div>
                </>
              )
              const style = { display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.75rem 1rem', borderRadius: 12, background: 'var(--dew)', border: '1px solid var(--mist)', textDecoration: 'none', color: 'inherit', transition: 'all 0.3s' }
              return item.href
                ? <a key={item.label} href={item.href} style={style}>{inner}</a>
                : <div key={item.label} style={style}>{inner}</div>
            })}
          </div>
        </div>

        <div className="card fade-in fade-in-delay-2">
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>Send a Message</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {['Your Name', 'Email Address'].map(p => (
                <div key={p} style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-mid)', textTransform: 'uppercase' as const, letterSpacing: '0.05em' }}>{p}</label>
                  <input type={p === 'Email Address' ? 'email' : 'text'} placeholder={p === 'Email Address' ? 'your@email.com' : 'e.g. Juan dela Cruz'} style={{ padding: '0.75rem 1rem', border: '2px solid var(--mist)', borderRadius: 10, fontFamily: 'Lato,sans-serif', fontSize: '0.95rem', color: 'var(--text-dark)', background: 'white', outline: 'none' }} />
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-mid)', textTransform: 'uppercase' as const, letterSpacing: '0.05em' }}>Subject</label>
              <input type="text" placeholder="What's this about?" style={{ padding: '0.75rem 1rem', border: '2px solid var(--mist)', borderRadius: 10, fontFamily: 'Lato,sans-serif', fontSize: '0.95rem', color: 'var(--text-dark)', background: 'white', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-mid)', textTransform: 'uppercase' as const, letterSpacing: '0.05em' }}>Message</label>
              <textarea rows={6} placeholder="Write your message here..." style={{ padding: '0.75rem 1rem', border: '2px solid var(--mist)', borderRadius: 10, fontFamily: 'Lato,sans-serif', fontSize: '0.95rem', color: 'var(--text-dark)', background: 'white', outline: 'none', resize: 'vertical' }} />
            </div>
            <button className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>🌿 Send Message</button>
          </div>
        </div>

      </div>
    </div>
  )
}