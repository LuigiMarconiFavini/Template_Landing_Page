import Animate from './Animate'

const steps = [
  { n: '01', icon: '📲', title: 'Descargá la app', desc: 'Disponible en iOS y Android. También funciona en el navegador.' },
  { n: '02', icon: '⚙️', title: 'Configurá tu espacio', desc: 'Importá tus proyectos o empezá desde cero. Tarda menos de 2 minutos.' },
  { n: '03', icon: '🚀', title: 'Invitá a tu equipo', desc: 'Mandá invitaciones por email o link. Tu equipo entra y ya está listo.' },
]

export default function HowItWorks() {
  return (
    <section className="py-24" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Cómo funciona</p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
              Listo en 3 pasos
            </h2>
          </div>
        </Animate>

        <div className="relative grid md:grid-cols-3 gap-8">
          <div className="hidden md:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px"
            style={{ background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' }} />

          {steps.map((s, i) => (
            <Animate key={i} delay={i * 130} from="bottom">
              <div className="relative flex flex-col items-center text-center">
                <div className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-3xl mb-6"
                  style={{ background: 'var(--color-surface)', boxShadow: `0 0 0 4px var(--color-bg), 0 8px 24px rgba(99,102,241,0.15)` }}>
                  <div className="absolute inset-0 rounded-full opacity-10" style={{ background: 'var(--grad-cta)' }} />
                  {s.icon}
                </div>
                <span className="text-xs font-bold mb-2" style={{ color: 'var(--color-primary)' }}>{s.n}</span>
                <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--color-text)' }}>{s.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{s.desc}</p>
              </div>
            </Animate>
          ))}
        </div>

        <Animate delay={200}>
          <div className="mt-16 text-center">
            <a href="#waitlist" className="btn-primary mx-auto">Quiero empezar ahora →</a>
          </div>
        </Animate>
      </div>
    </section>
  )
}
