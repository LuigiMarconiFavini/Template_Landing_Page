import { useState } from 'react'
import Animate from './Animate'

const RESEND_KEY   = import.meta.env.VITE_RESEND_API_KEY  || ''
const NOTIFY_EMAIL = import.meta.env.VITE_NOTIFY_EMAIL     || 'hello@flowly.app'

async function sendEmail(email) {
  if (!RESEND_KEY) {
    console.log('[Waitlist] Email recibido (modo demo):', email)
    await new Promise(r => setTimeout(r, 800))
    return { ok: true }
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${RESEND_KEY}` },
    body: JSON.stringify({
      from: 'Flowly Waitlist <waitlist@flowly.app>', to: [NOTIFY_EMAIL],
      subject: `🎉 Nuevo registro en waitlist: ${email}`,
      html: `<h2>Nuevo registro</h2><p><strong>Email:</strong> ${email}</p><p><strong>Fecha:</strong> ${new Date().toLocaleString('es-AR')}</p>`,
    }),
  })
  if (res.ok) {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${RESEND_KEY}` },
      body: JSON.stringify({
        from: 'Flowly <hello@flowly.app>', to: [email],
        subject: '¡Estás en la lista! 🎉',
        html: `<div style="font-family:sans-serif;max-width:500px;margin:0 auto"><h1 style="color:#6366F1">¡Ya estás adentro!</h1><p>Gracias por unirte a la waitlist. Serás de los primeros en acceder.</p><p style="color:#9ca3af;font-size:13px">— El equipo de Flowly</p></div>`,
      }),
    })
  }
  return res
}

export default function Waitlist() {
  const [email,   setEmail]   = useState('')
  const [status,  setStatus]  = useState('idle')
  const [message, setMessage] = useState('')

  const validate = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate(email)) { setStatus('error'); setMessage('Ingresá un email válido.'); return }
    setStatus('loading')
    try {
      const res = await sendEmail(email)
      if (res.ok) { setStatus('success'); setMessage('¡Listo! Te avisamos cuando abramos el acceso.'); setEmail('') }
      else throw new Error()
    } catch { setStatus('error'); setMessage('Algo salió mal. Intentá de nuevo.') }
  }

  return (
    <section id="waitlist" className="py-24" style={{ background: 'var(--color-bg)' }}>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <Animate delay={0}>
          <div className="badge mx-auto mb-6 w-fit"><span>⏳</span><span>Acceso anticipado — plazas limitadas</span></div>
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4 tracking-tight" style={{ color: 'var(--color-text)' }}>
            Sé el primero en probarlo
          </h2>
          <p className="mb-10 leading-relaxed" style={{ color: 'var(--color-muted)' }}>
            Dejá tu email y te avisamos cuando abramos el acceso anticipado. Sin spam. Cancelás cuando quieras.
          </p>
        </Animate>

        <Animate delay={150}>
          {status === 'success' ? (
            <div className="rounded-2xl p-8 border" style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
              <div className="text-4xl mb-3">🎉</div>
              <h3 className="font-display font-bold text-lg mb-2" style={{ color: 'var(--color-text)' }}>¡Ya estás en la lista!</h3>
              <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{message}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="flex flex-col sm:flex-row gap-3 p-2 rounded-2xl border"
                style={{ background: 'var(--color-surface)', borderColor: status === 'error' ? '#EC4899' : 'var(--color-border)' }}>
                <input type="email" value={email} onChange={e => { setEmail(e.target.value); setStatus('idle') }}
                  placeholder="tu@email.com" disabled={status === 'loading'} required
                  className="flex-1 px-4 py-3 text-sm rounded-xl outline-none bg-transparent"
                  style={{ color: 'var(--color-text)' }} />
                <button type="submit" disabled={status === 'loading'} className="btn-primary whitespace-nowrap disabled:opacity-70">
                  {status === 'loading'
                    ? <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />Enviando...</span>
                    : 'Anotarme →'}
                </button>
              </div>
              {status === 'error' && <p className="mt-2 text-xs text-center" style={{ color: '#EC4899' }}>{message}</p>}
              <p className="mt-3 text-xs" style={{ color: 'var(--color-muted)' }}>🔒 Nunca compartimos tu email. Podés darte de baja en cualquier momento.</p>
            </form>
          )}
        </Animate>

        <Animate delay={250}>
          <div className="flex items-center justify-center gap-6 mt-10">
            {[{ n: '2,847', label: 'ya anotados' }, { n: '< 48hs', label: 'tiempo de respuesta' }, { n: '100%', label: 'sin spam' }].map((s, i) => (
              <div key={i} className="text-center">
                <p className="font-display font-bold text-lg" style={{ color: 'var(--color-text)' }}>{s.n}</p>
                <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </Animate>
      </div>
    </section>
  )
}
