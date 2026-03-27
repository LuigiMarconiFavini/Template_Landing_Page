import { useState } from 'react'
import Animate from './Animate'

const faqs = [
  { q: '¿Puedo usar Flowly gratis para siempre?', a: 'Sí. El plan Free es permanente, sin límite de tiempo. Incluye hasta 3 proyectos, 5 miembros y 1 GB de almacenamiento. Sin tarjeta de crédito requerida.' },
  { q: '¿Qué pasa si cancelo mi suscripción?', a: 'Podés cancelar en cualquier momento desde tu panel. Seguís teniendo acceso hasta el final del período pago y luego pasás automáticamente al plan Free. Tus datos nunca se borran.' },
  { q: '¿Funciona sin conexión a internet?', a: 'Sí. La app móvil tiene modo offline completo. Podés crear, editar y completar tareas sin conexión. Todo se sincroniza automáticamente cuando volvés a conectarte.' },
  { q: '¿Puedo importar mis proyectos desde otras apps?', a: 'Sí. Flowly importa desde Trello, Asana, Notion y archivos CSV. El proceso tarda menos de 5 minutos y te acompaña un wizard paso a paso.' },
  { q: '¿Tienen plan para estudiantes o ONGs?', a: 'Sí, ofrecemos 50% de descuento en el plan Pro para estudiantes verificados y organizaciones sin fines de lucro. Escribinos a hello@flowly.app con tu credencial.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section id="faq" className="py-24" style={{ background: 'var(--color-surface)' }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Animate delay={0}>
          <div className="text-center mb-14">
            <p className="section-label mb-3">FAQ</p>
            <h2 className="text-4xl sm:text-5xl font-display font-bold tracking-tight" style={{ color: 'var(--color-text)' }}>
              Preguntas frecuentes
            </h2>
          </div>
        </Animate>

        <div className="flex flex-col" style={{ borderTop: '1px solid var(--color-border)' }}>
          {faqs.map((f, i) => (
            <Animate key={i} delay={i * 70} from="bottom">
              <div style={{ borderBottom: '1px solid var(--color-border)' }}>
                <button className="w-full flex justify-between items-center py-5 text-left gap-4" onClick={() => setOpen(open === i ? null : i)}>
                  <span className="font-display font-semibold text-sm sm:text-base" style={{ color: 'var(--color-text)' }}>{f.q}</span>
                  <span className="flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center text-sm transition-transform"
                    style={{ borderColor: 'var(--color-border)', color: 'var(--color-muted)', transform: open === i ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                    +
                  </span>
                </button>
                {open === i && (
                  <p className="pb-5 text-sm leading-relaxed" style={{ color: 'var(--color-muted)' }}>{f.a}</p>
                )}
              </div>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  )
}
