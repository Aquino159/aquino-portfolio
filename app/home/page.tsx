import Link from 'next/link'

export default function Home() {
  return (
    <>
      <style>{`
        @keyframes float { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-18px) rotate(8deg)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes orbit { from{transform:rotate(0deg) translateX(120px) rotate(0deg)} to{transform:rotate(360deg) translateX(120px) rotate(-360deg)} }
      `}</style>

      <div style={{ minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4rem', padding: '4rem 4rem', maxWidth: 1200, margin: '0 auto', position: 'relative', overflow: 'hidden', flexWrap: 'wrap' }}>

        {[{t:'10%',l:'5%',s:'2.5rem',d:'0s',e:'🍃'},{t:'70%',l:'2%',s:'3.5rem',d:'1s',e:'🌿'},{t:'15%',r:'2%',s:'2.5rem',d:'0.5s',e:'🍂'},{b:'10%',r:'5%',s:'2rem',d:'2s',e:'🌱'}].map((l,i)=>(
          <span key={i} style={{position:'absolute',fontSize:l.s,opacity:0.22,pointerEvents:'none',top:(l as any).t,left:(l as any).l,right:(l as any).r,bottom:(l as any).b,animation:`float 6s ease-in-out ${l.d} infinite`}}>{l.e}</span>
        ))}

        {/* Left: Content */}
        <div style={{ flex: 1, minWidth: 280, animation: 'fadeInUp 0.8s ease both' }}>
          <p style={{ fontFamily: "'Caveat', cursive", fontSize: '1.4rem', color: 'var(--fern)', marginBottom: '0.5rem' }}>Hello, I&apos;m</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(2.8rem,6vw,4.5rem)', color: 'var(--forest)', lineHeight: 1.05, marginBottom: '1rem' }}>
            Ineil Grenth<br /><span style={{ color: 'var(--fern)', fontStyle: 'italic' }}>S. Aquino</span>
          </h1>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.5rem', fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-mid)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            <span>BSIT Student</span><span style={{ color: 'var(--sage)' }}>·</span>
            <span>Web Developer</span><span style={{ color: 'var(--sage)' }}>·</span>
            <span>Nature Lover</span>
          </div>

          <p style={{ color: 'var(--text-light)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', maxWidth: 500 }}>
            A curious mind from PLSP, passionate about creating meaningful digital experiences — one bug fix at a time. I believe mistakes make you stronger, and every project is a new chance to grow.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <Link href="/projects" className="btn btn-primary">🌱 View Projects</Link>
            <Link href="/contact" className="btn btn-outline">✉️ Say Hello</Link>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {[{href:'/about',icon:'🌿',label:'About'},{href:'/skills',icon:'⚡',label:'Skills'},{href:'/hobbies',icon:'🎮',label:'Hobbies'},{href:'/gallery',icon:'📷',label:'Gallery'}].map(l => (
              <Link key={l.href} href={l.href} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 1rem', borderRadius: 50, background: 'var(--dew)', border: '1px solid var(--mist)', color: 'var(--text-mid)', fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none', transition: 'all 0.3s' }}>
                <span>{l.icon}</span><span>{l.label}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Right: Visual */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', animation: 'fadeInUp 0.8s ease 0.2s both' }}>
          <div style={{ position: 'relative', width: 260, height: 260 }}>
            <div style={{ width: 200, height: 200, borderRadius: '50%', background: 'linear-gradient(135deg, var(--forest), var(--moss), var(--fern))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Playfair Display', serif", fontSize: '4rem', color: 'white', fontWeight: 700, position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', boxShadow: '0 16px 60px rgba(45,74,45,0.3)', border: '4px solid rgba(255,255,255,0.6)' }}>IG</div>
            {['🌿','🍃','🌱'].map((emoji, i) => (
              <div key={i} style={{ position: 'absolute', top: '50%', left: '50%', width: 260, height: 260, marginTop: -130, marginLeft: -130, animation: `orbit 8s linear ${i * 2.7}s infinite`, fontSize: '1.6rem', display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>{emoji}</div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '2rem', background: 'white', padding: '1.25rem 2rem', borderRadius: 16, boxShadow: '0 4px 24px var(--shadow)', border: '1px solid var(--mist)' }}>
            {[{n:'2',l:'Projects'},{n:'NCII',l:'CSS Passer'},{n:'4',l:'Languages'}].map(s => (
              <div key={s.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem' }}>
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', fontWeight: 700, color: 'var(--forest)' }}>{s.n}</span>
                <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--stone)', fontWeight: 700 }}>{s.l}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  )
}