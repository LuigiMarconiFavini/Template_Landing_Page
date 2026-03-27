import Animate from './Animate'

const logos = ['Notion', 'Slack', 'Figma', 'Linear', 'Vercel', 'Stripe']

export default function LogoStrip() {
  return (
    <section className="py-14 border-y" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <p className="text-center text-xs font-medium uppercase tracking-widest mb-8" style={{ color: 'var(--color-muted)' }}>
            Usado por equipos en las mejores empresas
          </p>
        </Animate>
        <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-12">
          {logos.map((name, i) => (
            <Animate key={name} delay={i * 80}>
              <span className="text-lg font-display font-bold cursor-default select-none transition-colors" style={{ color: 'var(--color-border)' }}
                onMouseEnter={e => e.target.style.color = 'var(--color-muted)'}
                onMouseLeave={e => e.target.style.color = 'var(--color-border)'}>
                {name}
              </span>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  )
}
