import Animate from './Animate'

const testimonials = [
  {
    name: 'Valentina Ríos', role: 'Product Manager · Mercadolibre',
    avatar: 'VR', color: '#6366F1', rating: 5,
    text: 'Probé 7 apps de productividad distintas. Flowly es la única que mi equipo adoptó en menos de una semana sin que yo tuviera que insistir.',
  },
  {
    name: 'Martín Ferreyra', role: 'CTO · Startup',
    avatar: 'MF', color: '#EC4899', rating: 5,
    text: 'La vista de carga del equipo nos cambió la vida. Por fin sabemos quién tiene margen y quién está al límite antes de asignar tareas.',
  },
  {
    name: 'Camila Reyes', role: 'Diseñadora UX · Freelance',
    avatar: 'CR', color: '#8B5CF6', rating: 5,
    text: 'Uso Flowly para manejar 4 clientes a la vez. El modo offline es un golazo cuando viajo. Jamás pierdo contexto.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Testimonios</p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
              Lo que dice la gente
            </h2>
          </div>
        </Animate>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Animate key={i} delay={i * 110} from="bottom">
              <div className="card flex flex-col gap-4 h-full">
                <div className="flex gap-0.5 text-amber-400">{'★'.repeat(t.rating)}</div>
                <p className="text-sm leading-relaxed flex-1" style={{ color: 'var(--color-muted)' }}>"{t.text}"</p>
                <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid var(--color-border)' }}>
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ background: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold font-display" style={{ color: 'var(--color-text)' }}>{t.name}</p>
                    <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  )
}
