import { useState } from 'react'
import Animate from './Animate'

const plans = [
  {
    name: 'Free', monthly: 0, annual: 0,
    desc: 'Para empezar solo o con un equipo chico.',
    cta: 'Empezar gratis', ctaStyle: 'outline',
    features: ['Hasta 3 proyectos', '5 miembros', '1 GB de almacenamiento', 'App iOS y Android', 'Soporte por email'],
  },
  {
    name: 'Pro', monthly: 12, annual: 8,
    desc: 'Para profesionales y equipos que necesitan más.',
    cta: 'Empezar 14 días gratis', ctaStyle: 'primary', highlight: true, badge: 'Más popular',
    features: ['Proyectos ilimitados', '25 miembros', '50 GB de almacenamiento', 'IA de priorización', 'Reportes automáticos', 'Integraciones premium', 'Soporte prioritario'],
  },
  {
    name: 'Team', monthly: 29, annual: 20,
    desc: 'Para empresas con flujos de trabajo complejos.',
    cta: 'Contactar ventas', ctaStyle: 'outline',
    features: ['Todo de Pro', 'Miembros ilimitados', '500 GB de almacenamiento', 'SSO / SAML', 'Admin dashboard', 'SLA garantizado', 'Onboarding dedicado'],
  },
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="precios" className="py-24" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <div className="text-center mb-12">
            <p className="section-label mb-3">Precios</p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight mb-4" style={{ color: 'var(--color-text)' }}>
              Simple y predecible
            </h2>
            <p className="mb-8" style={{ color: 'var(--color-muted)' }}>Sin sorpresas. Cancelás cuando quieras.</p>
            <div className="inline-flex items-center gap-3 rounded-full px-2 py-1.5 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
              <button onClick={() => setAnnual(false)} className="px-4 py-1.5 rounded-full text-sm font-medium transition-all" style={{ background: !annual ? 'var(--color-dark)' : 'transparent', color: !annual ? '#fff' : 'var(--color-muted)' }}>
                Mensual
              </button>
              <button onClick={() => setAnnual(true)} className="px-4 py-1.5 rounded-full text-sm font-medium transition-all" style={{ background: annual ? 'var(--color-dark)' : 'transparent', color: annual ? '#fff' : 'var(--color-muted)' }}>
                Anual <span className="ml-1.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: '#dcfce7', color: '#16a34a' }}>−33%</span>
              </button>
            </div>
          </div>
        </Animate>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((p, i) => (
            <Animate key={i} delay={i * 100} from="bottom">
              <div className="rounded-3xl p-7 flex flex-col gap-5 relative"
                style={p.highlight
                  ? { background: 'linear-gradient(145deg, #6366F1, #8B5CF6, #EC4899)', boxShadow: '0 20px 60px rgba(99,102,241,0.35)' }
                  : { background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}>

                {p.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[11px] font-bold px-3 py-1 rounded-full shadow" style={{ background: 'var(--color-surface)', color: 'var(--color-primary)', border: '1px solid var(--color-border)' }}>
                    {p.badge}
                  </div>
                )}

                <div>
                  <p className="text-sm font-semibold mb-1" style={{ color: p.highlight ? 'rgba(255,255,255,0.7)' : 'var(--color-muted)' }}>{p.name}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-bold" style={{ color: p.highlight ? '#fff' : 'var(--color-text)' }}>
                      ${annual ? p.annual : p.monthly}
                    </span>
                    <span className="text-sm" style={{ color: p.highlight ? 'rgba(255,255,255,0.6)' : 'var(--color-muted)' }}>/mes</span>
                  </div>
                  {annual && p.monthly > 0 && (
                    <p className="text-xs mt-0.5" style={{ color: p.highlight ? 'rgba(255,255,255,0.6)' : 'var(--color-muted)' }}>Facturado anualmente</p>
                  )}
                  <p className="text-sm mt-2 leading-relaxed" style={{ color: p.highlight ? 'rgba(255,255,255,0.8)' : 'var(--color-muted)' }}>{p.desc}</p>
                </div>

                <a href="#" className="text-center py-3 rounded-2xl font-semibold text-sm transition-all"
                  style={p.highlight
                    ? { background: '#fff', color: 'var(--color-primary)' }
                    : p.ctaStyle === 'primary'
                    ? { background: 'var(--grad-cta)', color: '#fff' }
                    : { border: '1px solid var(--color-border)', color: 'var(--color-text)' }}>
                  {p.cta}
                </a>

                <ul className="space-y-2.5">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] flex-shrink-0"
                        style={p.highlight ? { background: 'rgba(255,255,255,0.2)', color: '#fff' } : { background: 'var(--grad-card)', color: 'var(--color-primary)' }}>✓</span>
                      <span style={{ color: p.highlight ? 'rgba(255,255,255,0.9)' : 'var(--color-text)' }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  )
}
