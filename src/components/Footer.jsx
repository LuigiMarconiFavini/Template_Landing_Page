import Animate from './Animate'

const footerLinks = {
  Producto: ['Features', 'Precios', 'Changelog', 'Roadmap'],
  Empresa:  ['Sobre nosotros', 'Blog', 'Prensa', 'Trabajo'],
  Legal:    ['Privacidad', 'Términos', 'Cookies', 'Seguridad'],
}

export default function Footer() {
  return (
    <>
      {/* CTA Final */}
      <section className="py-24" style={{ background: 'var(--color-surface)' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <Animate delay={0}>
            <div className="rounded-3xl p-12 text-white relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6, #EC4899)' }}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
              <div className="relative z-10">
                <p className="text-white/60 text-sm font-semibold uppercase tracking-widest mb-4">Empezá hoy</p>
                <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4 leading-tight">
                  Tu equipo lo va a<br />agradecer.
                </h2>
                <p className="text-white/70 mb-8 text-lg">14 días de prueba gratis. Sin tarjeta. Sin compromisos.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href="#waitlist" className="px-8 py-4 bg-white rounded-full font-bold text-sm transition-all hover:bg-white/90" style={{ color: 'var(--color-primary)' }}>
                    Empezar gratis →
                  </a>
                  <a href="#" className="px-8 py-4 bg-white/10 border border-white/30 text-white rounded-full font-semibold text-sm hover:bg-white/20 transition-all">
                    Ver demo en vivo
                  </a>
                </div>
                <div className="flex items-center justify-center gap-3 mt-8">
                  {['App Store', 'Google Play'].map(s => (
                    <div key={s} className="flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-xl">
                      <span className="text-lg">{s === 'App Store' ? '🍎' : '▶'}</span>
                      <div className="text-left">
                        <p className="text-[9px] text-white/50 leading-none">Disponible en</p>
                        <p className="text-xs text-white font-semibold">{s}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Animate>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16" style={{ background: '#0A0A12' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <Animate delay={0}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold" style={{ background: 'var(--grad-cta)' }}>F</span>
                  <span className="font-display font-bold text-lg text-white">Flowly</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#6B7280' }}>La app de productividad que tu equipo realmente va a usar.</p>
              </div>
              {Object.entries(footerLinks).map(([cat, links]) => (
                <div key={cat}>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#6B7280' }}>{cat}</p>
                  <ul className="space-y-2.5">
                    {links.map(l => (
                      <li key={l}><a href="#" className="text-sm transition-colors" style={{ color: '#4B5563' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#4B5563'}>{l}</a></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Animate>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8" style={{ borderTop: '1px solid #1F2937' }}>
            <p className="text-xs" style={{ color: '#374151' }}>© 2025 Flowly. Todos los derechos reservados.</p>
            <div className="flex items-center gap-4">
              {['Twitter', 'LinkedIn', 'GitHub'].map(s => (
                <a key={s} href="#" className="text-xs transition-colors" style={{ color: '#374151' }} onMouseEnter={e => e.target.style.color = '#fff'} onMouseLeave={e => e.target.style.color = '#374151'}>{s}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
