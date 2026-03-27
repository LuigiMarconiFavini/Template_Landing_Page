import { useEffect, useRef, useState } from 'react'
import Animate from './Animate'

const stats = [
  { value: 50000, suffix: '+', label: 'Equipos activos' },
  { value: 98,    suffix: '%', label: 'Tasa de satisfacción' },
  { value: 4.9,   suffix: '',  label: 'Estrellas en App Store' },
  { value: 12,    suffix: 'M', label: 'Tareas completadas' },
]

function useCountUp(target, duration = 1800, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    const isFloat = !Number.isInteger(target)
    const steps = 60
    const increment = target / steps
    const interval = duration / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) { setCount(target); clearInterval(timer) }
      else setCount(isFloat ? parseFloat(current.toFixed(1)) : Math.floor(current))
    }, interval)
    return () => clearInterval(timer)
  }, [start, target, duration])
  return count
}

function StatCard({ value, suffix, label, start, delay }) {
  const count = useCountUp(value, 1800, start)
  const isFloat = !Number.isInteger(value)
  return (
    <Animate delay={delay} from="bottom">
      <div className="text-center">
        <div className="text-4xl sm:text-5xl font-display font-extrabold mb-2">
          <span style={{ background: 'var(--grad-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {isFloat ? count.toFixed(1) : count.toLocaleString()}{suffix}
          </span>
        </div>
        <p className="text-sm font-medium" style={{ color: 'var(--color-muted)' }}>{label}</p>
      </div>
    </Animate>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-20 border-y" style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <p className="text-center text-xs font-semibold uppercase tracking-widest mb-12" style={{ color: 'var(--color-primary)' }}>
            Flowly en números
          </p>
        </Animate>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} start={started} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  )
}
