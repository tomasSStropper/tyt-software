import { Link } from 'react-router-dom'
import { CONTACT } from '../../i18n/dictionary'
import { useLang } from '../../i18n/LanguageContext'
import './hero.css'

const COPY = {
  es: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Software a la medida de tu negocio.',
    lead: 'Sistemas de reservas, micro apps, sitios web y automatizaciones para negocios en Costa Rica. Hablás directo con quien lo construye.',
    book: 'Agendá una llamada',
    note: 'La llamada que agendás no tiene costo',
    seeWork: 'Ver proyectos',
    listLabel: 'Lo que construimos',
    list: ['Reservas para cabinas, tours y rent a car', 'Micro apps para un rubro', 'Sitios web para tu marca', 'Automatizaciones, con tu aprobación en precios y cobros'],
    proof: 'Usamos nuestro propio CRM, TyT Heart, para trabajar en TyT',
  },
  en: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Software built for your business.',
    lead: 'Booking systems, micro apps, websites and automations for businesses in Costa Rica. You talk directly with the people who build it.',
    book: 'Book a call',
    note: 'The call you book is free',
    seeWork: 'See our work',
    listLabel: 'What we build',
    list: ['Bookings for cabins, tours and car rentals', 'Micro apps for one industry', 'Websites for your brand', 'Automations, with your approval on prices and payments'],
    proof: 'We use our own CRM, TyT Heart, to run TyT',
  },
} as const

export function Hero({ onScene = false }: { onScene?: boolean }) {
  const { lang } = useLang()
  const c = COPY[lang]

  return (
    <section className={`hero ${onScene ? 'hero--scene' : ''}`} aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__layout">
        <div className="hero-a__screen">
          <span className="hero-a__cross hero-a__cross--tl" aria-hidden="true" />
          <span className="hero-a__cross hero-a__cross--br" aria-hidden="true" />
          <p className="mono-label hero-a__label">{c.listLabel}</p>
          <ul className="hero-a__list mono">
            {c.list.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="hero-a__proof mono">
            {c.proof}
            <span className="hero-a__cursor" aria-hidden="true" />
          </p>
        </div>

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
      </div>
    </section>
  )
}
