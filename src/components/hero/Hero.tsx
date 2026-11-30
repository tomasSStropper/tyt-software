import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT } from '../../i18n/dictionary'
import { useLang } from '../../i18n/LanguageContext'
import './hero.css'

type Example = { id: string; name: string; short: string; kind: string; summary: string; items: string[] }
type Copy = Record<
  'kicker' | 'title' | 'lead' | 'book' | 'note' | 'seeWork' | 'listLabel' | 'hint' | 'includes' | 'disclaimer' | 'close',
  string
> & { examples: Example[] }

const COPY: Record<'es' | 'en', Copy> = {
  es: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Software a la medida de tu negocio.',
    lead: 'Diseñamos y construimos el sistema que tu negocio necesita: reservas, agendas, micro apps, sitios web y automatizaciones. Empezamos por cómo trabajás hoy y hablás directo con quien lo construye.',
    book: 'Agendá una llamada',
    note: 'La llamada que agendás no tiene costo',
    seeWork: 'Ver proyectos',
    listLabel: 'Ejemplos de lo que podemos construir',
    hint: 'Abrí uno para ver qué incluye',
    includes: 'Qué incluye',
    disclaimer: 'Es un ejemplo. Lo ajustamos a tu negocio en la llamada.',
    close: 'Cerrar',
    examples: [
      {
        id: 'agenda',
        name: 'Agenda en línea',
        short: 'Agenda en línea',
        kind: 'Sistema',
        summary: 'Tus clientes eligen un espacio libre sin escribirte.',
        items: ['Horarios libres según tu disponibilidad', 'Confirmación por correo al reservar', 'Tu cliente cancela o cambia la cita desde su enlace, con 12 horas de anticipación'],
      },
      {
        id: 'cabinas',
        name: 'Reservas para cabinas',
        short: 'Reservas de cabinas',
        kind: 'Sistema',
        summary: 'Las solicitudes llegan ordenadas, con fechas y cupo.',
        items: ['Solicitudes de reserva en tu sitio, con fechas y cupo', 'Correo de llegada al huésped antes del viaje', 'Un panel con quién llega cada día'],
      },
      {
        id: 'caja',
        name: 'Cierre de caja para una soda',
        short: 'Cierre de caja',
        kind: 'Micro app',
        summary: 'Cierre de caja a la medida: efectivo, SINPE y tarjeta por separado. No reemplaza la factura electrónica.',
        items: ['Ventas del día por forma de pago', 'Diferencias entre lo anotado y lo contado, marcadas antes de cerrar', 'Resumen del día por correo'],
      },
      {
        id: 'instagram',
        name: 'Respuestas automáticas en Instagram',
        short: 'Respuestas en Instagram',
        kind: 'Automatización',
        summary: 'Quien comenta una palabra clave recibe la información sin que tengas que contestar a mano.',
        items: ['Respuesta por mensaje a quien comenta tu palabra clave', 'Cada persona queda como contacto, con aviso de para qué se usa', 'Lo que no sabe responder te llega a vos'],
      },
      {
        id: 'web',
        name: 'Sitio web para tu marca',
        short: 'Sitio web',
        kind: 'Sitio web',
        summary: 'Hecho para verse bien en el celular de tu cliente.',
        items: ['Adaptado al celular', 'Formulario que llega ordenado a tu correo', '2 meses de ajustes sin costo después de entregar'],
      },
    ],
  },
  en: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Software built for your business.',
    lead: 'We design and build the system your business needs: bookings, scheduling, micro apps, websites and automations. We start from how you work today and you talk directly with the people who build it.',
    book: 'Book a call',
    note: 'The call you book is free',
    seeWork: 'See our work',
    listLabel: 'Examples of what we can build',
    hint: 'Open one to see what it includes',
    includes: 'What it includes',
    disclaimer: 'This is an example. We adjust it to your business on the call.',
    close: 'Close',
    examples: [
      {
        id: 'agenda',
        name: 'Online scheduling',
        short: 'Online scheduling',
        kind: 'System',
        summary: 'Your clients pick a free slot without messaging you.',
        items: ['Free slots based on your availability', 'Confirmation by email when they book', 'Your client cancels or changes the appointment from their link, at least 12 hours ahead'],
      },
      {
        id: 'cabinas',
        name: 'Bookings for cabins',
        short: 'Cabin bookings',
        kind: 'System',
        summary: 'Requests arrive in order, with dates and capacity.',
        items: ['Booking requests on your site, with dates and capacity', 'Arrival email to the guest before the trip', 'A panel with who arrives each day'],
      },
      {
        id: 'caja',
        name: 'Cash closing for a small diner',
        short: 'Cash closing',
        kind: 'Micro app',
        summary: 'Custom cash closing: cash, SINPE and card kept separate. It does not replace electronic invoicing.',
        items: ['Daily sales by payment method', 'Differences between what was logged and what was counted, flagged before closing', 'Daily summary by email'],
      },
      {
        id: 'instagram',
        name: 'Automatic replies on Instagram',
        short: 'Instagram replies',
        kind: 'Automation',
        summary: 'Whoever comments a keyword gets the information without you replying by hand.',
        items: ['A direct message to whoever comments your keyword', 'Every person is saved as a contact, with notice of what it is used for', 'Anything it cannot answer comes to you'],
      },
      {
        id: 'web',
        name: 'A website for your brand',
        short: 'Website',
        kind: 'Website',
        summary: 'Made to look good on your client’s phone.',
        items: ['Mobile friendly', 'A form that arrives in order to your email', 'Two months of free adjustments after delivery'],
      },
    ],
  },
}

const SHEET_QUERY = '(max-width: 899px)'

export function Hero({ onScene = false }: { onScene?: boolean }) {
  const { lang } = useLang()
  const c = COPY[lang]
  const [openId, setOpenId] = useState<string | null>(null)
  const toggles = useRef(new Map<string, HTMLButtonElement>())
  const closers = useRef(new Map<string, HTMLButtonElement>())

  useEffect(() => {
    if (openId && window.matchMedia(SHEET_QUERY).matches) closers.current.get(openId)?.focus()
  }, [openId])

  const close = (id: string) => {
    setOpenId(null)
    toggles.current.get(id)?.focus()
  }

  return (
    <section className={`hero ${onScene ? 'hero--scene' : ''}`} aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__layout">
        <div className="hero__copy">
          <p className="mono-label hero__kicker">{c.kicker}</p>
          <h1 id="hero-title" className="display hero__title">
            {c.title}
          </h1>
          <p className="hero__lead">{c.lead}</p>
          <div className="hero__actions">
            <a className="tbtn tbtn--red" href={CONTACT.agendaUrl('hero')}>
              {c.book}
            </a>
            <Link className="tlink" to="/#proyectos">
              {c.seeWork}
            </Link>
          </div>
          <p className="mono-label hero__note">{c.note}</p>
        </div>

        <div className="hero-d__screen">
          <span className="hero-d__cross hero-d__cross--tl" aria-hidden="true" />
          <span className="hero-d__cross hero-d__cross--br" aria-hidden="true" />
          <h2 className="mono-label hero-d__label" id="hero-ejemplos">
            {c.listLabel}
          </h2>
          <p className="hero-d__hint">{c.hint}</p>
          <ul className="hero-d__list" aria-labelledby="hero-ejemplos">
            {c.examples.map((ex) => {
              const open = openId === ex.id
              const panelId = `hero-ej-${ex.id}`
              return (
                <li key={ex.id} className="hero-d__item" data-open={open}>
                  <button
                    type="button"
                    className="hero-d__toggle"
                    aria-expanded={open}
                    aria-controls={panelId}
                    ref={(el) => {
                      if (el) toggles.current.set(ex.id, el)
                    }}
                    onClick={() => setOpenId(open ? null : ex.id)}
                  >
                    <span className="hero-d__name mono">{ex.name}</span>
                    <span className="hero-d__short mono">{ex.short}</span>
                    <span className="hero-d__kind mono">{ex.kind}</span>
                    <span className="hero-d__sign" aria-hidden="true" />
                  </button>
                  <div
                    className="hero-d__panel"
                    id={panelId}
                    role="region"
                    aria-label={ex.name}
                    inert={!open}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') close(ex.id)
                    }}
                  >
                    <div className="hero-d__inner">
                      <div className="hero-d__sheet-head">
                        <p className="mono hero-d__sheet-title">{ex.name}</p>
                        <button
                          type="button"
                          className="tlink tlink--both hero-d__close"
                          ref={(el) => {
                            if (el) closers.current.set(ex.id, el)
                          }}
                          onClick={() => close(ex.id)}
                        >
                          {c.close}
                        </button>
                      </div>
                      <p className="hero-d__summary">{ex.summary}</p>
                      <p className="mono-label hero-d__includes">{c.includes}</p>
                      <ul className="hero-d__points">
                        {ex.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <p className="hero-d__disclaimer">{c.disclaimer}</p>
                      <a className="tlink hero-d__book" href={CONTACT.agendaUrl('hero')}>
                        {c.book}
                      </a>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
