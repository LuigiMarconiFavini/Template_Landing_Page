import Animate from './Animate'

const benefits = [
  { icon: '⚡', title: 'Setup en 2 minutos', desc: 'Sin configuraciones complejas. Importá tu flujo de trabajo existente y empezá de inmediato.' },
  { icon: '🤝', title: 'Colaboración en tiempo real', desc: 'Tu equipo ve los cambios al instante. Sin conflictos, sin "¿cuál es la última versión?".' },
  { icon: '📊', title: 'Reportes automáticos', desc: 'Cada lunes recibís un resumen de progreso sin tener que armar nada a mano.' },
  { icon: '🔒', title: 'Privacidad garantizada', desc: 'Tus datos son solo tuyos. Encriptación end-to-end, sin publicidad, sin rastreo.' },
  { icon: '📱', title: 'Native en iOS y Android', desc: 'La misma experiencia fluida en todos tus dispositivos. Online y offline.' },
  { icon: '🔗', title: 'Integra todo', desc: 'Conectá con Slack, Google Workspace, GitHub y más de 50 herramientas en un clic.' },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Por qué Flowly</p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
              Todo lo que necesitás,<br />
              <span style={{ background: 'var(--grad-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                nada que no necesitás
              </span>
            </h2>
          </div>
        </Animate>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((b, i) => (
            <Animate key={i} delay={i * 90} from="bottom">
              <div className="card h-full">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4" style={{ background: 'var(--grad-card)' }}>
                  {b.icon}
                </div>
                <h3 className="font-display font-bold mb-2" style={{ color: 'var(--color-text)' }}>{b.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{b.desc}</p>
              </div>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  )
}
