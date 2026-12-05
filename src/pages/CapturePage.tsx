import { Link } from 'react-router-dom'
import { ArrowDown } from 'lucide-react'
import { CONTACT } from '../i18n/dictionary'
import { usePageMeta } from '../lib/usePageMeta'
import { CaptureForm } from '../components/captacion/CaptureForm'
import pages from '../content/captacion.json'

/**
 * Páginas de los TikTok de TyT (D-083): una por tema, con la misma plantilla y
 * el mismo formulario. Llegan desde el celular, así que van cortas: la
 * promesa, tres puntos y el formulario. Sin menú ni pie del sitio.
 *
 * Los textos viven en src/content/captacion.json, que también lee
 * scripts/prerender-meta.mjs. Es una oferta: sin casos ni cifras de clientes.
 */

export function CapturePage({ path }: { path: string }) {
  const copy = pages.find((p) => p.path === path) ?? pages[0]
  usePageMeta(copy.metaTitle, copy.metaDescription)
  const fact = 'fact' in copy ? copy : null

  return (
    <div lang="es" className="min-h-screen bg-paper text-ink">
      <a
        href="#formulario"
        className="sr-only bg-red px-4 py-3 text-on-red focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100"
      >
        Ir al formulario
      </a>

      <header className="border-b border-line">
        <div className="mx-auto flex max-w-5xl items-center px-4 py-3 sm:px-8">
          <Link to="/" className="flex min-h-11 items-center gap-3" aria-label="TyT Software & Solutions, ir al inicio">
            <img src="/icon-192.png" alt="" width="36" height="36" className="h-9 w-9" />
            <span className="text-sm font-semibold tracking-wide text-ink">TyT Software &amp; Solutions</span>
          </Link>
        </div>
      </header>

      <main>
        <section className="lp-grid border-b border-line">
          <div className="mx-auto max-w-5xl px-4 pt-10 pb-12 sm:px-8 lg:pt-16 lg:pb-16">
            <p className="lp-rise mono-label text-red-ink">{copy.kicker}</p>
            <h1
              className="lp-rise mt-4 max-w-[18ch] font-display text-[2.3rem] leading-[1.04] font-bold tracking-tight text-balance text-ink sm:text-6xl"
              style={{ animationDelay: '80ms' }}
            >
              {copy.title}
            </h1>
            <p className="lp-rise mt-5 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl" style={{ animationDelay: '160ms' }}>
              {copy.sub}
            </p>
            <a
              href="#formulario"
              className="lp-rise group mt-7 inline-flex min-h-13 w-full items-center justify-center gap-3 bg-red px-7 py-4 text-base font-semibold text-on-red transition-colors duration-200 hover:bg-red-bright sm:w-auto"
              style={{ animationDelay: '240ms' }}
            >
              Quiero uno para mi negocio
              <ArrowDown size={18} className="transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="border-b border-line" aria-labelledby="que-hace">
          <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 lg:py-16">
            <h2 id="que-hace" className="mono-label text-mist">
              {copy.pointsTitle}
            </h2>
            <ol className="mt-6 grid gap-8 md:grid-cols-3 md:gap-6">
              {copy.points.map((item, i) => (
                <li key={item.name} className="border-t-2 border-red pt-5">
                  <span className="mono-label text-red-ink">0{i + 1}</span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-ink">{item.name}</h3>
                  <p className="mt-2 text-ink-soft">{item.desc}</p>
                </li>
              ))}
            </ol>
            {fact && (
              <figure className="mt-10 border-l-2 border-line pl-5">
                <blockquote className="max-w-2xl text-lg text-ink">{fact.fact}</blockquote>
                <figcaption className="mt-2 text-sm text-mist">Fuente: {fact.factSource}</figcaption>
              </figure>
            )}
          </div>
        </section>

        <section id="formulario" className="scroll-mt-4 bg-paper-deep" aria-label="Formulario">
          <div className="mx-auto max-w-2xl px-4 py-12 sm:px-8 lg:py-16">
            <CaptureForm title={copy.formTitle} origin={copy.origin} utm={copy.utm} wishPlaceholder={copy.wishPlaceholder} />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} TyT Software &amp; Solutions · Costa Rica</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/privacidad" className="underline-offset-4 hover:text-ink hover:underline">
              Privacidad
            </Link>
            <a href={`mailto:${CONTACT.email}`} className="underline-offset-4 hover:text-ink hover:underline">
              {CONTACT.email}
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
