import { useState, useEffect } from 'react'

const links = [
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Features',   href: '#features' },
  { label: 'Precios',    href: '#precios' },
  { label: 'FAQ',        href: '#faq' },
]

function IconSun() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  )
}

function IconMoon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  )
}

export default function Navbar({ dark, setDark }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'backdrop-blur-md shadow-sm' : 'bg-transparent'}`}
      style={scrolled ? { background: 'color-mix(in srgb, var(--color-surface) 85%, transparent)', borderBottom: '1px solid var(--color-border)' } : {}}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold" style={{ background: 'var(--grad-cta)' }}>F</span>
          <span className="font-display font-bold text-lg" style={{ color: 'var(--color-text)' }}>Flowly</span>
        </a>

        <nav className="hidden md:flex items-center gap-6">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium transition-opacity opacity-60 hover:opacity-100" style={{ color: 'var(--color-text)' }}>{l.label}</a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button onClick={() => setDark(!dark)} className="w-9 h-9 rounded-xl flex items-center justify-center transition-all" style={{ background: 'var(--color-border)', color: 'var(--color-muted)' }} aria-label="Cambiar tema">
            {dark ? <IconSun /> : <IconMoon />}
          </button>
          <a href="#" className="text-sm font-medium opacity-60 hover:opacity-100 transition-opacity" style={{ color: 'var(--color-text)' }}>Log in</a>
          <a href="#waitlist" className="btn-primary text-sm py-2">Empezar gratis</a>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'var(--color-border)', color: 'var(--color-muted)' }}>
            {dark ? <IconSun /> : <IconMoon />}
          </button>
          <button className="p-2 rounded-lg" style={{ color: 'var(--color-muted)' }} onClick={() => setMenuOpen(!menuOpen)}>
            <span className="text-xl leading-none">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 py-4 flex flex-col gap-3 border-t" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm font-medium py-1 opacity-70 hover:opacity-100" style={{ color: 'var(--color-text)' }} onClick={() => setMenuOpen(false)}>{l.label}</a>
          ))}
          <a href="#waitlist" className="btn-primary text-center mt-2" onClick={() => setMenuOpen(false)}>Empezar gratis</a>
        </div>
      )}
    </header>
  )
}
