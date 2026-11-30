import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CONTACT } from '../../i18n/dictionary'
import { useLang } from '../../i18n/LanguageContext'
import './hero.css'

type Rubro = { id: string; label: string; heading: string; items: string[] }
type Copy = Record<'kicker' | 'title' | 'lead' | 'pick' | 'build' | 'example' | 'book' | 'note' | 'seeWork', string> & {
  rubros: Rubro[]
}

const COPY: Record<'es' | 'en', Copy> = {
  es: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Software hecho para tu tipo de negocio.',
    lead: 'Sistemas de reservas, micro apps, sitios web y automatizaciones a la medida. Hablás directo con quien lo construye.',
    pick: 'Elegí tu negocio',
    build: 'te construiríamos',
    example: 'Es un ejemplo. Lo definimos con vos en la llamada.',
    book: 'Agendá una llamada',
    note: 'La llamada que agendás no tiene costo',
    seeWork: 'Ver proyectos',
    rubros: [
      {
        id: 'cabinas',
        label: 'Cabinas',
        heading: 'Para tus cabinas',
        items: ['Solicitudes de reserva en tu sitio, con fechas y cupo', 'Correo de llegada al huésped antes del viaje', 'Un panel con quién llega cada día'],
      },
      {
        id: 'tours',
        label: 'Tours',
        heading: 'Para tus tours',
        items: ['Reservas por fecha y cupo', 'Correo con el punto de encuentro y qué llevar', 'Una micro app para tu tour, hecha para una sola tarea'],
      },
      {
        id: 'rentacar',
        label: 'Rent a car',
        heading: 'Para tu rent a car',
        items: ['Reservas por fechas y tipo de carro', 'Hoja de entrega con fotos del carro', 'Un panel con los carros que salen y vuelven'],
      },
      {
        id: 'talleres',
        label: 'Talleres',
        heading: 'Para tu taller',
        items: ['App de recepción con fotos y hoja de recibo', 'Aviso por correo cuando el carro está listo', 'La lista de trabajos por estado'],
      },
      {
        id: 'inmobiliarias',
        label: 'Inmobiliarias',
        heading: 'Para tu inmobiliaria',
        items: ['Catálogo de propiedades que actualizás vos', 'Formulario de interés que llega ordenado', 'Seguimiento de cada interesado'],
      },
      {
        id: 'otro',
        label: 'Otro',
        heading: 'Para tu negocio',
        items: ['Un sitio web para tu marca', 'Una micro app que hace una sola cosa bien', 'Automatizaciones, con tu aprobación en precios y cobros'],
      },
    ],
  },
  en: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Software built for your kind of business.',
    lead: 'Custom booking systems, micro apps, websites and automations. You talk directly with the people who build it.',
    pick: 'Pick your business',
    build: 'we would build',
    example: 'This is an example. We define it with you on the call.',
    book: 'Book a call',
    note: 'The call you book is free',
    seeWork: 'See our work',
    rubros: [
      {
        id: 'cabinas',
        label: 'Cabins',
        heading: 'For your cabins',
        items: ['Booking requests on your site, with dates and capacity', 'Arrival email to the guest before the trip', 'A panel with who arrives each day'],
      },
      {
        id: 'tours',
        label: 'Tours',
        heading: 'For your tours',
        items: ['Bookings by date and capacity', 'Email with the meeting point and what to bring', 'A micro app for your tours, built for one task'],
      },
      {
        id: 'rentacar',
        label: 'Car rental',
        heading: 'For your car rental',
        items: ['Bookings by dates and car type', 'Handover sheet with photos of the car', 'A panel with the cars going out and coming back'],
      },
      {
        id: 'talleres',
        label: 'Repair shops',
        heading: 'For your repair shop',
        items: ['Check-in app with photos and a receipt', 'Email notice when the car is ready', 'The job list by status'],
      },
      {
        id: 'inmobiliarias',
        label: 'Real estate',
        heading: 'For your agency',
        items: ['A listings catalog you update yourself', 'An interest form that arrives in order', 'Follow up on every lead'],
      },
      {
        id: 'otro',
        label: 'Other',
        heading: 'For your business',
        items: ['A website for your brand', 'A micro app that does one thing well', 'Automations, with your approval on prices and payments'],
      },
    ],
  },
}

export function Hero({ onScene = false }: { onScene?: boolean }) {
  const { lang } = useLang()
  const c = COPY[lang]
  const [picked, setPicked] = useState('cabinas')
  const rubro = c.rubros.find((r) => r.id === picked) ?? c.rubros[0]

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
          <div className="hero__actions hero-c__desk">
            <a className="tbtn tbtn--red" href={CONTACT.agendaUrl('hero')}>
              {c.book}
            </a>
            <Link className="tlink" to="/#proyectos">
              {c.seeWork}
            </Link>
          </div>
          <p className="mono-label hero__note hero-c__desk">{c.note}</p>
        </div>

        <div className="hero-c__tool">
          <fieldset className="hero-c__pick">
            <legend className="mono-label">{c.pick}</legend>
            <div className="hero-c__chips">
              {c.rubros.map((r) => (
                <label key={r.id} className="hero-c__chip">
                  <input
                    type="radio"
                    name="hero-rubro"
                    value={r.id}
                    checked={picked === r.id}
                    onChange={() => setPicked(r.id)}
                  />
                  <span className="mono">{r.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="hero-c__panel" aria-live="polite">
            <span className="hero-c__cross hero-c__cross--tl" aria-hidden="true" />
            <span className="hero-c__cross hero-c__cross--br" aria-hidden="true" />
            <div key={rubro.id} className="hero-c__swap">
              <p className="hero-c__heading mono">
                {rubro.heading}, {c.build}:
              </p>
              <ul className="hero-c__items">
                {rubro.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <p className="hero-c__example">{c.example}</p>
          </div>

          <div className="hero__actions hero-c__mobile">
            <a className="tbtn tbtn--red" href={CONTACT.agendaUrl('hero')}>
              {c.book}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
