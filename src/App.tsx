import { lazy, Suspense } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { LanguageProvider, useLang } from './i18n/LanguageContext'
import { ScrollManager } from './lib/ScrollManager'
import { CrtNav } from './components/crt/CrtNav'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import niches from './content/niches.json'
import capturePages from './content/captacion.json'

// Las subpáginas se cargan aparte: no pesan en la portada.
const ArenaDeskPage = lazy(() => import('./pages/ArenaDeskPage').then((m) => ({ default: m.ArenaDeskPage })))
const NichePage = lazy(() => import('./pages/NichePage').then((m) => ({ default: m.NichePage })))
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })))
const DiagnosisPage = lazy(() => import('./pages/DiagnosisPage').then((m) => ({ default: m.DiagnosisPage })))
const ProposalPage = lazy(() => import('./pages/ProposalPage').then((m) => ({ default: m.ProposalPage })))
const OptOutPage = lazy(() => import('./pages/OptOutPage').then((m) => ({ default: m.OptOutPage })))
const SitePreviewPage = lazy(() => import('./pages/SitePreviewPage').then((m) => ({ default: m.SitePreviewPage })))
const SystemPage = lazy(() => import('./pages/SystemPage').then((m) => ({ default: m.SystemPage })))
const CapturePage = lazy(() => import('./pages/CapturePage').then((m) => ({ default: m.CapturePage })))
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })))

const PRODUCTION_HOSTS = ['www.tytsoftware.com', 'tytsoftware.com']
const CAPTURE_PATHS = capturePages.map((p) => p.path)

/** Rayas de interferencia sobre el DOM (el lienzo dibuja las suyas). */
const DASHES = [
  { left: '12%', top: '31%', width: 22, delay: '0s' },
  { left: '58%', top: '18%', width: 34, delay: '-0.9s' },
  { left: '74%', top: '67%', width: 18, delay: '-1.7s' },
  { left: '33%', top: '82%', width: 28, delay: '-2.2s' },
]

function Shell() {
  const { t } = useLang()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const bare = pathname.replace(/\/+$/, '')
  if (CAPTURE_PATHS.includes(bare)) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-paper" />}>
        <CapturePage path={bare} />
      </Suspense>
    )
  }
  if (bare === '/sistema') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-paper" />}>
        <SystemPage />
      </Suspense>
    )
  }
  if (
    pathname.startsWith('/diagnostico/') ||
    pathname.startsWith('/propuesta/') ||
    pathname.startsWith('/baja/') ||
    pathname.startsWith('/muestra/')
  ) {
    return (
      <Suspense fallback={<div className="min-h-screen bg-slate-50" />}>
        <Routes>
          <Route path="/diagnostico/:token" element={<DiagnosisPage />} />
          <Route path="/propuesta/:token" element={<ProposalPage />} />
          <Route path="/baja/:token" element={<OptOutPage />} />
          <Route path="/muestra/:token" element={<SitePreviewPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    )
  }
  return (
    <>
      <a
        href="#main"
        className="mono-label sr-only bg-red px-4 py-3 text-on-red focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100"
      >
        {t.a11y.skip}
      </a>
      <ScrollManager />
      <CrtNav />
      <main id="main">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/arenadesk" element={<ArenaDeskPage />} />
            {niches.map((niche) => (
              <Route key={niche.path} path={niche.path} element={<NichePage niche={niche} />} />
            ))}
            <Route path="/privacidad-agenda" element={<LegalPage doc="privacidad-agenda" />} />
            <Route path="/condiciones-agenda" element={<LegalPage doc="condiciones-agenda" />} />
            <Route path="/privacidad-redes" element={<LegalPage doc="privacidad-redes" />} />
            <Route path="/condiciones-redes" element={<LegalPage doc="condiciones-redes" />} />
            {/* borrador: en el dominio de producción no existe hasta que lo apruebe un abogado */}
            {!PRODUCTION_HOSTS.includes(window.location.hostname) && (
              <Route path="/privacidad" element={<LegalPage doc="privacidad-sitio" draft />} />
            )}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {/* en la portada el pie vive dentro de la pantalla de contacto */}
      {!isHome && <Footer />}
      <div className="crt-veil" aria-hidden="true" />
      <div className="crt-dashes" aria-hidden="true">
        {DASHES.map((d, i) => (
          <i key={i} style={{ left: d.left, top: d.top, width: d.width, animationDelay: d.delay }} />
        ))}
      </div>
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Shell />
    </LanguageProvider>
  )
}
