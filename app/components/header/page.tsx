'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '/home',         label: 'Home' },
  { href: '/about',        label: 'About' },
  { href: '/skills',       label: 'Skills' },
  { href: '/projects',     label: 'Projects' },
  { href: '/hobbies',      label: 'Hobbies' },
  { href: '/education',    label: 'Education' },
  { href: '/achievements', label: 'Awards' },
  { href: '/resume',       label: 'Resume' },
  { href: '/gallery',      label: 'Gallery' },
  { href: '/contact',      label: 'Contact' },
]

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  return (
    <>
      <style>{`
        @keyframes sway { 0%,100%{transform:rotate(-5deg)} 50%{transform:rotate(5deg)} }
        .nav-link:hover { background: var(--mist) !important; color: var(--forest) !important; }
        @media (max-width: 900px) {
          .hamburger-btn { display: flex !important; }
          .main-nav { position: fixed !important; top: 0; right: ${menuOpen ? '0' : '-100%'};
            width: min(300px,80vw); height: 100vh; background: var(--cream) !important;
            flex-direction: column !important; justify-content: center; align-items: flex-start !important;
            padding: 2rem; gap: 0.5rem !important; box-shadow: -4px 0 24px rgba(45,74,45,0.15);
            transition: right 0.4s ease; }
        }
      `}</style>

      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '0.8rem 2rem' : '1.2rem 2rem',
        background: scrolled ? 'rgba(245,240,232,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow: scrolled ? '0 2px 24px rgba(45,74,45,0.1)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

          <Link href="/home" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
            <span style={{ fontSize: '1.5rem', display: 'inline-block', animation: 'sway 3s ease-in-out infinite' }}>🌿</span>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', fontWeight: 700, color: 'var(--forest)' }}>
              Ineil<span style={{ color: 'var(--fern)' }}>.dev</span>
            </span>
          </Link>

          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{ display: 'none', flexDirection: 'column', gap: 5, background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
            aria-label="Toggle menu"
          >
            <span style={{ display: 'block', width: 26, height: 2, background: 'var(--forest)', borderRadius: 2, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ display: 'block', width: 26, height: 2, background: 'var(--forest)', borderRadius: 2, opacity: menuOpen ? 0 : 1, transition: 'all 0.3s' }} />
            <span style={{ display: 'block', width: 26, height: 2, background: 'var(--forest)', borderRadius: 2, transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>

          <nav className="main-nav" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="nav-link" style={{
                padding: '0.4rem 0.85rem',
                borderRadius: 50,
                fontSize: '0.88rem',
                fontWeight: 700,
                color: pathname === link.href ? 'white' : 'var(--text-mid)',
                background: pathname === link.href ? 'linear-gradient(135deg, var(--moss), var(--forest))' : 'transparent',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                textTransform: 'uppercase' as const,
                letterSpacing: '0.02em',
              }}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
    </>
  )
}