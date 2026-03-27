import Animate from './Animate'

const features = [
  {
    tag: 'Gestión de tareas',
    title: 'Tu lista de pendientes, pero inteligente',
    desc: 'Flowly prioriza automáticamente tus tareas según deadlines, importancia y tu energía del momento. Nunca más preguntarte "¿qué hago ahora?".',
    points: ['Priorización automática con IA', 'Subtareas y dependencias', 'Fechas límite con recordatorios'],
    mockup: 'tasks',
  },
  {
    tag: 'Trabajo en equipo',
    title: 'Tu equipo sincronizado, sin reuniones extra',
    desc: 'Asigná tareas, dejá comentarios contextuales y seguí el progreso de cada proyecto en tiempo real. Todo en un solo lugar.',
    points: ['Asignación de responsables', 'Comentarios y menciones @', 'Vista de carga por persona'],
    mockup: 'team',
  },
]

function MockupTasks() {
  return (
    <div className="rounded-3xl p-5 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', boxShadow: '0 20px 60px rgba(99,102,241,0.12)' }}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-300" />
        <div className="w-3 h-3 rounded-full bg-yellow-300" />
        <div className="w-3 h-3 rounded-full bg-green-300" />
        <span className="text-xs ml-2 font-medium" style={{ color: 'var(--color-muted)' }}>Mis tareas</span>
      </div>
      {[
        { label: 'Diseño home v3', tag: 'Alta', color: '#EC4899', done: false },
        { label: 'Revisar copywriting', tag: 'Media', color: '#F59E0B', done: true },
        { label: 'Deploy staging', tag: 'Alta', color: '#EC4899', done: false },
        { label: 'Reunión cliente', tag: 'Baja', color: '#6366F1', done: true },
      ].map((t, i) => (
        <div key={i} className="flex items-center gap-3 py-2.5 last:border-0" style={{ borderBottom: '1px solid var(--color-border)' }}>
          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${t.done ? 'bg-primary border-primary' : ''}`} style={!t.done ? { borderColor: 'var(--color-muted)' } : {}}>
            {t.done && <span className="text-white text-[10px]">✓</span>}
          </div>
          <span className="text-sm flex-1" style={{ color: t.done ? 'var(--color-muted)' : 'var(--color-text)', textDecoration: t.done ? 'line-through' : 'none' }}>{t.label}</span>
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: t.color + '18', color: t.color }}>{t.tag}</span>
        </div>
      ))}
      <div className="mt-3 p-3 rounded-xl text-xs text-white font-medium" style={{ background: 'var(--grad-cta)' }}>
        ✨ Siguiente prioridad sugerida por IA: Diseño home v3
      </div>
    </div>
  )
}

function MockupTeam() {
  const members = [
    { name: 'Ana', color: '#6366F1', tasks: 4, done: 2 },
    { name: 'Carlos', color: '#EC4899', tasks: 6, done: 5 },
    { name: 'Lena', color: '#8B5CF6', tasks: 3, done: 1 },
  ]
  return (
    <div className="rounded-3xl p-5 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)', boxShadow: '0 20px 60px rgba(99,102,241,0.12)' }}>
      <p className="text-sm font-display font-bold mb-4" style={{ color: 'var(--color-text)' }}>Carga del equipo — esta semana</p>
      {members.map((m, i) => (
        <div key={i} className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ background: m.color }}>{m.name[0]}</div>
              <span className="text-sm font-medium" style={{ color: 'var(--color-text)' }}>{m.name}</span>
            </div>
            <span className="text-xs" style={{ color: 'var(--color-muted)' }}>{m.done}/{m.tasks} tareas</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
            <div className="h-2 rounded-full transition-all" style={{ width: `${(m.done / m.tasks) * 100}%`, background: m.color }} />
          </div>
        </div>
      ))}
      <div className="mt-2 flex gap-2">
        <div className="flex-1 rounded-xl p-3 text-center" style={{ background: 'var(--color-bg)' }}>
          <p className="text-xl font-display font-bold" style={{ color: 'var(--color-text)' }}>86%</p>
          <p className="text-[10px]" style={{ color: 'var(--color-muted)' }}>Completado</p>
        </div>
        <div className="flex-1 rounded-xl p-3 text-center" style={{ background: 'var(--grad-card)' }}>
          <p className="text-xl font-display font-bold" style={{ color: 'var(--color-primary)' }}>13</p>
          <p className="text-[10px]" style={{ color: 'var(--color-muted)' }}>Tareas totales</p>
        </div>
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="py-24" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <div className="text-center mb-20">
            <p className="section-label mb-3">Features</p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
              Diseñado para enfocarte
            </h2>
          </div>
        </Animate>

        <div className="flex flex-col gap-24">
          {features.map((f, i) => (
            <div key={i} className={`flex flex-col lg:flex-row gap-12 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <Animate className="flex-1 w-full max-w-sm mx-auto lg:max-w-none" delay={0} from={i % 2 === 0 ? 'left' : 'right'}>
                {f.mockup === 'tasks' ? <MockupTasks /> : <MockupTeam />}
              </Animate>
              <Animate className="flex-1" delay={150} from={i % 2 === 0 ? 'right' : 'left'}>
                <span className="badge mb-4">{f.tag}</span>
                <h3 className="text-3xl font-display font-bold mb-4 leading-tight" style={{ color: 'var(--color-text)' }}>{f.title}</h3>
                <p className="leading-relaxed mb-6" style={{ color: 'var(--color-muted)' }}>{f.desc}</p>
                <ul className="space-y-3">
                  {f.points.map((p, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm" style={{ color: 'var(--color-text)' }}>
                      <span className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs flex-shrink-0" style={{ background: 'var(--grad-cta)' }}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </Animate>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
