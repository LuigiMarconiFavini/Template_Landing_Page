import { useInView } from '../hooks/useInView'

export default function Animate({ children, delay = 0, className = '', from = 'bottom' }) {
  const { ref, inView } = useInView()

  const transforms = {
    bottom: 'translateY(28px)',
    left:   'translateX(-28px)',
    right:  'translateX(28px)',
    none:   'none',
  }

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity:    inView ? 1 : 0,
        transform:  inView ? 'translate(0,0)' : transforms[from],
        transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
