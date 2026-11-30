import { Link } from 'react-router-dom'
import { CONTACT } from '../../i18n/dictionary'
import { useLang } from '../../i18n/LanguageContext'
import './hero.css'

const COPY = {
  es: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Tu negocio, con su propio sistema.',
    lead: 'Construimos sistemas de reservas, micro apps, sitios web y automatizaciones a la medida. El sistema hace lo repetido y vos aprobás lo importante.',
    book: 'Agendá una llamada',
    note: 'La llamada que agendás no tiene costo',
    seeWork: 'Ver proyectos',
    demo: {
      app: 'Cabinas · Reservas',
      tag: 'Ejemplo',
      caption: 'Ejemplo con datos ficticios, no un cliente real. Llega una solicitud, el dueño la aprueba y el huésped recibe el correo de llegada.',
      request: 'Solicitud nueva',
      detail: '2 noches · 12 al 14 dic · 2 personas',
      waiting: 'Espera tu sí',
      approved: 'Confirmada',
      approve: 'Aprobar',
      sent: 'Correo de llegada enviado al huésped',
      days: ['J', 'V', 'S', 'D', 'L', 'M', 'M'],
    },
  },
  en: {
    kicker: 'TyT Software & Solutions · Costa Rica',
    title: 'Your business, with its own system.',
    lead: 'We build custom booking systems, micro apps, websites and automations. The system handles the repetitive work and you approve what matters.',
    book: 'Book a call',
    note: 'The call you book is free',
    seeWork: 'See our work',
    demo: {
      app: 'Cabins · Bookings',
      tag: 'Example',
      caption: 'Example with made up data, not a real client. A request comes in, the owner approves it and the guest gets the arrival email.',
      request: 'New request',
      detail: '2 nights · Dec 12 to 14 · 2 guests',
      waiting: 'Needs your OK',
      approved: 'Confirmed',
      approve: 'Approve',
      sent: 'Arrival email sent to the guest',
      days: ['T', 'F', 'S', 'S', 'M', 'T', 'W'],
    },
  },
} as const

const FIRST_DAY = 10
const BOOKED = [12, 13]

export function Hero({ onScene = false }: { onScene?: boolean }) {
  const { lang } = useLang()
  const c = COPY[lang]
  const d = c.demo

  return (
    <section className={`hero ${onScene ? 'hero--scene' : ''}`} aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__layout">
        <figure className="hero-b__demo">
          <div className="hero-b__app" aria-hidden="true">
            <div className="hero-b__bar mono">
              <span>{d.app}</span>
              <span className="hero-b__tag">{d.tag}</span>
            </div>

            <ol className="hero-b__days mono">
              {d.days.map((letter, i) => {
                const day = FIRST_DAY + i
                return (
                  <li key={day} className={BOOKED.includes(day) ? 'hero-b__day hero-b__day--booked' : 'hero-b__day'}>
                    <span>{letter}</span>
                    <strong>{day}</strong>
                  </li>
                )
              })}
            </ol>

            <div className="hero-b__card">
              <div className="hero-b__row">
                <div>
                  <p className="hero-b__request mono">{d.request}</p>
                  <p className="hero-b__detail">{d.detail}</p>
                </div>
                <span className="hero-b__status mono">
                  <span className="hero-b__chip hero-b__chip--wait">{d.waiting}</span>
                  <span className="hero-b__chip hero-b__chip--ok">{d.approved}</span>
                </span>
              </div>
              <span className="hero-b__approve mono">{d.approve}</span>
            </div>

            <p className="hero-b__log mono">{d.sent}</p>
          </div>
          <figcaption className="hero-b__caption">{d.caption}</figcaption>
        </figure>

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
