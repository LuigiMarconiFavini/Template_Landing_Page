import { useState } from 'react'
import Animate from './Animate'

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">

      {/* Background blobs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full opacity-20 blur-3xl" style={{ background: 'var(--grad-hero)' }} />
        <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] rounded-full opacity-15 blur-3xl" style={{ background: 'var(--grad-cta)' }} />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #6366F1 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          {/* Left: copy */}
          <Animate delay={0} from="bottom">
            <div>
              <div className="badge mb-6 w-fit">
                <span>✦</span>
                <span>Más de 50,000 equipos ya lo usan</span>
              </div>

              <h1 className="text-5xl sm:text-6xl font-display font-extrabold leading-[1.05] tracking-tight mb-6" style={{ color: 'var(--color-text)' }}>
                Organize tu trabajo.{' '}
                <span style={{ background: 'var(--grad-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  Sin estrés.
                </span>
              </h1>

              <p className="text-lg leading-relaxed mb-8 max-w-md" style={{ color: 'var(--color-muted)' }}>
                Flowly reúne tus tareas, proyectos y equipo en un solo lugar.
                Menos reuniones, más resultados. Simple así.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a href="#waitlist" className="btn-primary">
                  Empezar gratis — es rápido <span>→</span>
                </a>
                <button onClick={() => setVideoOpen(true)} className="btn-outline flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0" style={{ background: 'var(--grad-cta)' }}>▶</span>
                  Ver demo (2 min)
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['#6366F1','#EC4899','#8B5CF6','#F59E0B'].map((c, i) => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold" style={{ background: c }}>
                      {['A','M','K','R'][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-400 text-sm">★★★★★</div>
                  <p className="text-xs" style={{ color: 'var(--color-muted)' }}>4.9 / 5 en App Store</p>
                </div>
              </div>
            </div>
          </Animate>

          {/* Right: phone mockup */}
          <Animate delay={220} from="right">
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute inset-0 blur-2xl opacity-30 scale-90" style={{ background: 'var(--grad-hero)' }} />

                <div className="relative w-64 rounded-[2.5rem] p-2 shadow-2xl" style={{ background: 'var(--color-dark)', boxShadow: '0 40px 80px rgba(99,102,241,0.3)' }}>
                  <div className="rounded-[2rem] overflow-hidden" style={{ background: 'var(--color-surface)', minHeight: 480 }}>
                    <div className="flex justify-center pt-3 pb-2">
                      <div className="w-20 h-5 rounded-full" style={{ background: 'var(--color-dark)' }} />
                    </div>
                    <div className="px-4 pb-6">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <p className="text-[10px]" style={{ color: 'var(--color-muted)' }}>Buenos días 👋</p>
                          <p className="text-sm font-bold font-display" style={{ color: 'var(--color-text)' }}>Mi espacio</p>
                        </div>
                        <div className="w-8 h-8 rounded-full" style={{ background: 'var(--grad-cta)' }} />
                      </div>

                      <div className="rounded-2xl p-3 mb-3 text-white" style={{ background: 'var(--grad-cta)' }}>
                        <p className="text-[10px] opacity-70 mb-1">Tareas completadas hoy</p>
                        <p className="text-2xl font-bold font-display">8 / 12</p>
                        <div className="mt-2 bg-white/20 rounded-full h-1.5">
                          <div className="bg-white h-1.5 rounded-full" style={{ width: '66%' }} />
                        </div>
                      </div>

                      {[
                        { label: 'Revisar diseño UI', done: true },
                        { label: 'Call con cliente', done: true },
                        { label: 'Entregar propuesta', done: false },
                        { label: 'Weekly standup', done: false },
                      ].map((t, i) => (
                        <div key={i} className="flex items-center gap-2 py-2 last:border-0" style={{ borderBottom: '1px solid var(--color-border)' }}>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center flex-shrink-0 ${t.done ? 'bg-primary border-primary' : ''}`} style={!t.done ? { borderColor: 'var(--color-muted)' } : {}}>
                            {t.done && <span className="text-white text-[8px]">✓</span>}
                          </div>
                          <span className="text-[11px]" style={{ color: t.done ? 'var(--color-muted)' : 'var(--color-text)', textDecoration: t.done ? 'line-through' : 'none' }}>{t.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="absolute -right-4 top-16 rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                  <span className="text-lg">🎉</span>
                  <div>
                    <p className="text-[10px] font-semibold" style={{ color: 'var(--color-text)' }}>Meta alcanzada</p>
                    <p className="text-[9px]" style={{ color: 'var(--color-muted)' }}>+12% esta semana</p>
                  </div>
                </div>
                <div className="absolute -left-6 bottom-24 rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold" style={{ background: 'var(--color-accent)' }}>M</div>
                  <div>
                    <p className="text-[10px] font-semibold" style={{ color: 'var(--color-text)' }}>María completó</p>
                    <p className="text-[9px]" style={{ color: 'var(--color-muted)' }}>Diseño final ✓</p>
                  </div>
                </div>
              </div>
            </div>
          </Animate>

        </div>
      </div>

      {/* Video Modal */}
      {videoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)' }} onClick={() => setVideoOpen(false)}>
          <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <button onClick={() => setVideoOpen(false)} className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center text-sm hover:bg-black/70 transition-colors">✕</button>
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe className="absolute inset-0 w-full h-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" title="Demo Flowly" frameBorder="0" allow="autoplay; fullscreen" allowFullScreen />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
