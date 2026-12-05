import { useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import { CONTACT } from '../../i18n/dictionary'
import { submitLead } from '../../lib/submitLead'
import type { Origin } from '../../lib/utm'

type Status = 'idle' | 'sending' | 'success' | 'mailto' | 'error'

const FIELD =
  'mt-2 block w-full min-h-12 border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-mist transition-colors duration-200 focus:border-red-bright focus:outline-none'

/** Formulario de las páginas de los TikTok de TyT. Mismo envío que la portada: public.leads o, sin entorno, correo. */
export function CaptureForm({
  title,
  origin,
  utm,
  wishPlaceholder,
}: {
  title: string
  origin: string
  utm: Origin
  wishPlaceholder: string
}) {
  const [status, setStatus] = useState<Status>('idle')
  const [missingReach, setMissingReach] = useState(false)
  const emailRef = useRef<HTMLInputElement>(null)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    if (String(data.get('company') ?? '') !== '') {
      setStatus('success')
      return
    }
    const email = String(data.get('email') ?? '').trim()
    const whatsapp = String(data.get('whatsapp') ?? '').trim()
    if (!email && !whatsapp) {
      setMissingReach(true)
      emailRef.current?.focus()
      return
    }
    setMissingReach(false)

    const business = String(data.get('business') ?? '').trim()
    const kind = String(data.get('kind') ?? '').trim()
    const wish = String(data.get('wish') ?? '').trim()
    const message = [
      origin,
      business && `Negocio: ${business}`,
      kind && `Tipo de negocio: ${kind}`,
      whatsapp && `WhatsApp: ${whatsapp}`,
      wish && `Le gustaría: ${wish}`,
    ]
      .filter(Boolean)
      .join('\n')

    setStatus('sending')
    const result = await submitLead(
      {
        full_name: String(data.get('name') ?? '').trim(),
        email: email || null,
        phone: whatsapp || null,
        message,
        company: business || null,
      },
      utm,
    )
    if (result.ok) {
      setStatus('success')
      form.reset()
    } else if ('fallback' in result) setStatus('mailto')
    else setStatus('error')
  }

  if (status === 'success') {
    return (
      <div className="border border-red bg-paper-deep p-6 sm:p-8" role="status">
        <CircleCheck size={28} className="text-red-ink" aria-hidden="true" />
        <p className="mt-4 font-display text-2xl font-bold text-ink">Listo, recibimos tus datos.</p>
        <p className="mt-2 text-ink-soft">
          Te escribimos en menos de un día hábil para conocer tu negocio y contarte cómo se vería el sistema.
        </p>
      </div>
    )
  }

  return (
    <form className="border border-line bg-paper-deep p-5 sm:p-8" onSubmit={onSubmit}>
      <p className="font-display text-2xl font-bold text-ink">{title}</p>
      <p className="mt-1 text-sm text-ink-soft">Déjanos tus datos y te escribimos.</p>

      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-company">Empresa, no llenar</label>
        <input id="cf-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="cf-name" className="text-sm font-semibold text-ink">
            Tu nombre
          </label>
          <input id="cf-name" name="name" type="text" required maxLength={120} autoComplete="name" className={FIELD} />
        </div>
        <div>
          <label htmlFor="cf-business" className="text-sm font-semibold text-ink">
            Nombre del negocio
          </label>
          <input
            id="cf-business"
            name="business"
            type="text"
            required
            maxLength={160}
            autoComplete="organization"
            className={FIELD}
          />
        </div>
        <div>
          <label htmlFor="cf-kind" className="text-sm font-semibold text-ink">
            Tipo de negocio
          </label>
          <input
            id="cf-kind"
            name="kind"
            type="text"
            required
            maxLength={120}
            placeholder="Cafetería, tienda, barbería, hotel…"
            className={FIELD}
          />
        </div>

        <fieldset aria-describedby="cf-reach-hint">
          <legend className="text-sm font-semibold text-ink">¿Cómo te contactamos?</legend>
          <p id="cf-reach-hint" className={`mt-1 text-sm ${missingReach ? 'text-red-ink' : 'text-mist'}`} role={missingReach ? 'alert' : undefined}>
            {missingReach ? 'Escribe tu correo o tu WhatsApp para poder responderte.' : 'Déjanos al menos uno.'}
          </p>
          <div className="mt-3 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cf-email" className="text-sm text-ink-soft">
                Correo
              </label>
              <input
                ref={emailRef}
                id="cf-email"
                name="email"
                type="email"
                maxLength={160}
                autoComplete="email"
                aria-invalid={missingReach || undefined}
                className={FIELD}
              />
            </div>
            <div>
              <label htmlFor="cf-whatsapp" className="text-sm text-ink-soft">
                WhatsApp
              </label>
              <input
                id="cf-whatsapp"
                name="whatsapp"
                type="tel"
                maxLength={40}
                autoComplete="tel"
                inputMode="tel"
                placeholder="Con código de país"
                aria-invalid={missingReach || undefined}
                className={FIELD}
              />
            </div>
          </div>
        </fieldset>

        <div>
          <label htmlFor="cf-wish" className="text-sm font-semibold text-ink">
            ¿Qué te gustaría que hiciera? <span className="font-normal text-mist">Opcional</span>
          </label>
          <textarea
            id="cf-wish"
            name="wish"
            maxLength={1200}
            rows={3}
            placeholder={wishPlaceholder}
            className={`${FIELD} resize-y`}
          />
        </div>
      </div>

      <label htmlFor="cf-consent" className="mt-6 flex items-start gap-3 text-sm text-ink-soft">
        <input id="cf-consent" name="consent" type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 accent-red" />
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
        className="mt-6 inline-flex min-h-13 w-full items-center justify-center bg-red px-6 py-3 text-base font-semibold text-on-red transition-colors duration-200 hover:bg-red-bright disabled:opacity-60"
      >
        {status === 'sending' ? 'Enviando…' : 'Enviar'}
      </button>

      {status === 'mailto' && (
        <p className="mt-4 text-sm text-ink-soft" role="status">
          Se abrió tu correo con el mensaje listo. Envíalo para que lo recibamos.
        </p>
      )}
      {status === 'error' && (
        <p className="mt-4 text-sm text-red-ink" role="alert">
          No se pudo enviar. Escríbenos a{' '}
          <a href={`mailto:${CONTACT.email}`} className="underline">
            {CONTACT.email}
          </a>
        </p>
      )}
    </form>
  )
}
