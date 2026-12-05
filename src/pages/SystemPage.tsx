import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Minus, Plus } from 'lucide-react'
import { CONTACT } from '../i18n/dictionary'
import { loadMetaPixel, pixelConfigured, readConsent, saveConsent, trackMeta, type Consent } from '../lib/metaPixel'
import { usePageMeta } from '../lib/usePageMeta'
import { Reveal } from '../components/Reveal'
import { ChatDemo } from '../components/sistema/ChatDemo'
import { LeadForm } from '../components/sistema/LeadForm'
import { MeasureConsent } from '../components/sistema/MeasureConsent'
import copy from '../content/sistema.json'

/**
 * Página de aterrizaje para los anuncios de Meta. Un solo objetivo: agendar la
 * llamada de diagnóstico. El formulario es la segunda salida.
 *
 * Va sin el menú ni el pie del sitio para que nada saque a la persona del
 * camino. Los textos viven en src/content/sistema.json, que también lee
 * scripts/prerender-meta.mjs.
 *
 * Precios: los de D-042 y D-044. Llamada sin costo: D-049. Sin testimonios
 * ni cifras de clientes hasta tener su permiso escrito.
 */

function agendaHref() {
  return CONTACT.agendaUrl('sistema')
}

function AgendaCta({ className = '', full = false }: { className?: string; full?: boolean }) {
  return (
    <a
      href={agendaHref()}
      onClick={() => trackMeta('Schedule')}
      className={`group inline-flex min-h-13 items-center justify-center gap-3 bg-red px-7 py-4 text-base font-semibold text-on-red transition-colors duration-200 hover:bg-red-bright ${full ? 'w-full' : ''} ${className}`}
    >
      Agendá una llamada sin costo
      <ArrowRight size={18} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
    </a>
  )
}

function Label({ children, tone = 'mist' }: { children: string; tone?: 'mist' | 'blue' }) {
  return <p className={`mono-label ${tone === 'blue' ? 'text-red-ink' : 'text-mist'}`}>{children}</p>
}

function Heading({ children, id }: { children: string; id?: string }) {
  return (
    <h2 id={id} className="mt-4 max-w-[20ch] font-display text-[2rem] leading-[1.05] font-bold tracking-tight text-balance text-ink sm:text-5xl">
      {children}
    </h2>
  )
}

function Faq({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="border-t border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-14 w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold text-ink transition-colors duration-200 hover:text-red-ink"
        >
          {q}
          {open ? <Minus size={20} className="shrink-0" aria-hidden="true" /> : <Plus size={20} className="shrink-0" aria-hidden="true" />}
        </button>
      </h3>
      <div id={id} hidden={!open} className="pb-6 pr-10 text-ink-soft">
        {a}
      </div>
    </div>
  )
}

/** Barra fija en el celular: aparece al dejar atrás el botón principal y se va al llegar al cierre. */
function StickyCta({
  heroRef,
  endRef,
  blocked,
}: {
  heroRef: RefObject<HTMLElement | null>
  endRef: RefObject<HTMLElement | null>
  blocked: boolean
}) {
  const [pastHero, setPastHero] = useState(false)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const hero = heroRef.current
    const end = endRef.current
    if (!hero || !end) return
    const a = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0))
    const b = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting))
    a.observe(hero)
    b.observe(end)
    return () => {
      a.disconnect()
      b.disconnect()
    }
  }, [heroRef, endRef])

  const show = pastHero && !atEnd && !blocked
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out-soft md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!show}
    >
      <AgendaCta full className={show ? '' : 'pointer-events-none'} />
    </div>
  )
}

export function SystemPage() {
  usePageMeta(copy.metaTitle, copy.metaDescription)
  const heroCta = useRef<HTMLDivElement>(null)
  const end = useRef<HTMLElement>(null)

  const [consent, setConsent] = useState<Consent>(() => readConsent())
  const askConsent = pixelConfigured() && consent === null

  useEffect(() => {
    if (consent === 'si') loadMetaPixel()
  }, [consent])

  function choose(value: 'si' | 'no') {
    saveConsent(value)
    setConsent(value)
  }

  return (
    <div lang="es" className="min-h-screen bg-paper text-ink">
      <a
        href="#contenido"
        className="sr-only bg-red px-4 py-3 text-on-red focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100"
      >
        Saltar al contenido
      </a>

      <header className="border-b border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <Link to="/" className="flex min-h-11 items-center gap-3" aria-label="TyT Software & Solutions, ir al inicio">
            <img src="/icon-192.png" alt="" width="36" height="36" className="h-9 w-9" />
            <span className="hidden text-sm font-semibold tracking-wide text-ink sm:inline">TyT Software &amp; Solutions</span>
          </Link>
          <a
            href={agendaHref()}
            onClick={() => trackMeta('Schedule')}
            className="inline-flex min-h-11 items-center border border-line px-4 text-sm font-semibold text-ink transition-colors duration-200 hover:border-red hover:text-red-ink"
          >
            Agendar llamada
          </a>
        </div>
      </header>

      <main id="contenido">
        <section className="lp-grid relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pt-20 lg:pb-24">
            <div>
              <p className="lp-rise mono-label text-red-ink">{copy.kicker}</p>
              <h1
                className="lp-rise mt-5 max-w-[16ch] font-display text-[2.5rem] leading-[1.02] font-bold tracking-tight text-balance text-ink sm:text-6xl lg:text-[4.2rem]"
                style={{ animationDelay: '80ms' }}
              >
                {copy.title}
              </h1>
              <p className="lp-rise mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl" style={{ animationDelay: '160ms' }}>
                {copy.sub}
              </p>
              <div ref={heroCta} className="lp-rise mt-8" style={{ animationDelay: '240ms' }}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <AgendaCta />
                  <a
                    href="#escribinos"
                    className="inline-flex min-h-13 items-center justify-center px-2 text-base font-semibold text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:decoration-ink"
                  >
                    ¿Preferís que te escribamos?
                  </a>
                </div>
                <p className="mt-4 text-sm text-mist">{copy.ctaNote}</p>
              </div>
            </div>
            <div className="lp-rise" style={{ animationDelay: '200ms' }}>
              <ChatDemo />
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-paper-deep" aria-labelledby="problema">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:py-28">
            <Reveal>
              <Label>El problema</Label>
              <Heading id="problema">{copy.problemsTitle}</Heading>
            </Reveal>
            <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
              {copy.problems.map((item, i) => (
                <Reveal key={item.name} delay={i * 90} className="h-full">
                  <article className="h-full bg-paper-deep p-6 sm:p-8">
                    <span className="mono-label text-mist">0{i + 1}</span>
                    <h3 className="mt-4 font-display text-2xl font-bold text-ink">{item.name}</h3>
                    <p className="mt-3 text-ink-soft">{item.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mt-10 max-w-2xl text-lg text-ink-soft">{copy.problemsClose}</p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line" aria-labelledby="solucion">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:py-28">
            <Reveal>
              <Label tone="blue">La solución</Label>
              <Heading id="solucion">{copy.solutionTitle}</Heading>
            </Reveal>

            <ol className="lp-branch mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
              {copy.solution.map((item, i) => (
                <li key={item.name}>
                  <Reveal delay={i * 110}>
                    <div className="relative border-t-2 border-red pt-6">
                      <span className="mono-label text-red-ink">0{i + 1}</span>
                      <h3 className="mt-3 font-display text-3xl font-bold text-ink">{item.name}</h3>
                      <p className="mt-3 text-ink-soft">{item.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <Reveal>
              <div className="mt-14 grid gap-8 border border-red p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] lg:items-center">
                <div>
                  <Label tone="blue">Con una persona</Label>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">{copy.humanTitle}</h3>
                </div>
                <ul className="space-y-4">
                  {copy.human.map((line) => (
                    <li key={line} className="flex items-start gap-3 text-ink-soft">
                      <Check size={20} className="mt-0.5 shrink-0 text-red-ink" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-paper-deep" aria-labelledby="casa">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <Reveal>
              <Label>Por qué TyT</Label>
              <Heading id="casa">{copy.proofTitle}</Heading>
              <p className="mt-6 max-w-lg text-lg text-ink-soft">{copy.proof}</p>
            </Reveal>
            <Reveal delay={120}>
              <ul className="divide-y divide-line border-y border-line lg:mt-10">
                {copy.proofPoints.map((line) => (
                  <li key={line} className="flex items-start gap-3 py-5 text-ink">
                    <ArrowRight size={18} className="mt-1 shrink-0 text-red-ink" aria-hidden="true" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line" aria-labelledby="pasos">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:py-28">
            <Reveal>
              <Label>El proceso</Label>
              <Heading id="pasos">{copy.stepsTitle}</Heading>
            </Reveal>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {copy.steps.map((step, i) => (
                <li key={step.name}>
                  <Reveal delay={i * 90}>
                    <div className="border-t border-line pt-6">
                      <span className="mono-label text-mist">Paso {i + 1}</span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-ink">{step.name}</h3>
                      <p className="mt-3 text-ink-soft">{step.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal>
              <div className="mt-12">
                <AgendaCta />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line bg-paper-deep" aria-labelledby="precios">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-8 lg:py-28">
            <Reveal>
              <Label>Precios</Label>
              <Heading id="precios">{copy.pricesTitle}</Heading>
            </Reveal>
            <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
              {copy.prices.map((item, i) => (
                <Reveal key={item.name} delay={i * 90} className="h-full">
                  <article className="flex h-full flex-col bg-paper-deep p-6 sm:p-8">
                    <h3 className="text-base font-semibold text-ink-soft">{item.name}</h3>
                    <p className="mt-3 font-display text-4xl font-bold tracking-tight text-ink">{item.price}</p>
                    <p className="mt-4 text-ink-soft">{item.desc}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mt-8 max-w-3xl text-ink-soft">{copy.pricesNote}</p>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-line" aria-labelledby="preguntas">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:py-28">
            <Reveal>
              <Label>Preguntas</Label>
              <Heading id="preguntas">Lo que nos preguntan antes de empezar.</Heading>
            </Reveal>
            <div className="border-b border-line">
              {copy.faq.map((item) => (
                <Faq key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </section>

        <section ref={end} id="escribinos" className="scroll-mt-4 border-t border-line bg-paper-deep" aria-labelledby="cierre">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">
            <Reveal>
              <Label tone="blue">Siguiente paso</Label>
              <Heading id="cierre">{copy.finalTitle}</Heading>
              <p className="mt-6 max-w-md text-lg text-ink-soft">{copy.finalSub}</p>
              <div className="mt-8">
                <AgendaCta />
              </div>
              <p className="mt-4 text-sm text-mist">{copy.ctaNote}</p>
            </Reveal>
            <Reveal delay={120}>
              <LeadForm />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className={`border-t border-line ${askConsent ? 'pb-56 md:pb-28' : 'pb-24 md:pb-0'}`}>
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} TyT Software &amp; Solutions · San Vito, Costa Rica</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacidad" className="underline-offset-4 hover:text-ink hover:underline">
              Privacidad
            </Link>
            <Link to="/condiciones-agenda" className="underline-offset-4 hover:text-ink hover:underline">
              Condiciones
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:text-ink hover:underline">
              {CONTACT.email}
            </a>
          </nav>
        </div>
      </footer>

      <StickyCta heroRef={heroCta} endRef={end} blocked={askConsent} />
      {askConsent && <MeasureConsent onChoose={choose} />}
    </div>
  )
}
