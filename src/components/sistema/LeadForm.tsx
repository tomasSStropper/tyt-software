import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import { CONTACT } from '../../i18n/dictionary'
import { trackMeta } from '../../lib/metaPixel'
import { submitLead } from '../../lib/submitLead'

type Status = 'idle' | 'sending' | 'success' | 'mailto' | 'error'

const FIELD =
  'mt-2 block w-full min-h-12 border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-mist transition-colors duration-200 focus:border-red-bright focus:outline-none'

/** Mismo envío que el formulario de la portada: public.leads o, sin entorno, correo. */
export function LeadForm() {
  const [status, setStatus] = useState<Status>('idle')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    if (String(data.get('company') ?? '') !== '') {
      setStatus('success')
      return
    }
    const reach = String(data.get('reach') ?? '').trim()
    const isEmail = reach.includes('@')
    const business = String(data.get('business') ?? '').trim()
    const pain = String(data.get('pain') ?? '').trim()
    const message = [
      'Llegó por la página /sistema.',
      business && `Negocio: ${business}`,
      pain && `Lo que se le escapa: ${pain}`,
    ]
      .filter(Boolean)
      .join('\n')

    setStatus('sending')
    const result = await submitLead({
      full_name: String(data.get('name') ?? '').trim(),
      email: isEmail ? reach : null,
      phone: isEmail ? null : reach,
      message,
      company: business || null,
    })
    if (result.ok) {
      trackMeta('Lead')
      setStatus('success')
      form.reset()
    } else if ('fallback' in result) setStatus('mailto')
    else setStatus('error')
  }

  if (status === 'success') {
    return (
      <div className="border border-red bg-paper-deep p-6 sm:p-8" role="status">
        <CircleCheck size={28} className="text-red-ink" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-bold text-ink">Recibido.</p>
        <p className="mt-2 text-ink-soft">Gracias. Una persona de TyT te contacta pronto.</p>
      </div>
    )
  }

  return (
    <form className="border border-line bg-paper-deep p-5 sm:p-8" onSubmit={onSubmit}>
      <p className="font-display text-xl font-bold text-ink">¿Preferís que te escribamos?</p>
      <p className="mt-1 text-sm text-ink-soft">Dejanos tus datos y te contactamos nosotros.</p>

      <div className="hp" aria-hidden="true">
        <label htmlFor="lp-company">Empresa, no llenar</label>
        <input id="lp-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="lp-name" className="text-sm font-semibold text-ink">
            Nombre
          </label>
          <input id="lp-name" name="name" type="text" required maxLength={120} autoComplete="name" className={FIELD} />
        </div>
        <div>
          <label htmlFor="lp-reach" className="text-sm font-semibold text-ink">
            Teléfono o correo
          </label>
          <input
            id="lp-reach"
            name="reach"
            type="text"
            required
            maxLength={160}
            autoComplete="email"
            inputMode="text"
            placeholder="8888 8888 o nombre@negocio.com"
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor="lp-business" className="text-sm font-semibold text-ink">
            Tu negocio
          </label>
          <input
            id="lp-business"
            name="business"
            type="text"
            required
            maxLength={160}
            autoComplete="organization"
            placeholder="Por ejemplo: tours en Monteverde"
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor="lp-pain" className="text-sm font-semibold text-ink">
            ¿Qué se te escapa hoy? <span className="font-normal text-mist">Opcional</span>
          </label>
          <textarea
            id="lp-pain"
            name="pain"
            maxLength={1500}
            rows={3}
            placeholder="Por ejemplo: contesto tarde los mensajes de la noche"
            className={`${FIELD} resize-y`}
          />
        </div>
      </div>

      <label htmlFor="lp-consent" className="mt-6 flex items-start gap-3 text-sm text-ink-soft">
        <input id="lp-consent" name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-red" />
        <span>
          Acepto la{' '}
          <Link to="/privacidad" className="text-ink underline underline-offset-2 hover:text-red-ink">
            política de privacidad
          </Link>{' '}
          y que TyT use mis datos para responderme.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center bg-ink px-6 py-3 font-semibold text-paper transition-colors duration-200 hover:bg-ink-soft disabled:opacity-60"
      >
        {status === 'sending' ? 'Enviando…' : 'Enviar'}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-mist">
        Usamos tus datos para responderte y darle seguimiento a tu consulta. Quedan en el sistema de TyT y podés pedir
        que los borremos cuando quieras.{' '}
        <Link to="/privacidad" className="underline underline-offset-2 hover:text-ink">
          Política de privacidad
        </Link>
      </p>

      {status === 'mailto' && (
        <p className="mt-4 text-sm text-ink-soft" role="status">
          Se abrió tu correo para enviarnos el mensaje directo.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-4 text-sm text-red-ink" role="alert">
          No se pudo enviar. Escribinos a{' '}
          <a href={`mailto:${CONTACT.email}`} className="underline">
            {CONTACT.email}
          </a>
        </p>
      )}
    </form>
  )
}
