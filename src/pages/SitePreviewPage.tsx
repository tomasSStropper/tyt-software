import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import { ArrowRight, Camera, ChevronDown, Clock, MapPin, MessageCircle, Navigation } from 'lucide-react'
import { PREVIEWS, PREVIEW_TEXT as T, type PreviewContent, type PreviewSection } from '../content/sitePreviews'
import { CONTACT } from '../i18n/dictionary'
import { loadSitePreview, type PreviewFamily, type SitePreview } from '../lib/sitePreview'
import { usePageMeta } from '../lib/usePageMeta'

type State = { status: 'loading' } | { status: 'missing' } | { status: 'error' } | { status: 'ready'; data: SitePreview }

type Hint = (text: string) => void

const NEUTRAL = '#f8fafc'
const DISPLAY_SERIF = 'ui-serif, Georgia, Cambria, "Times New Roman", serif'
const DISPLAY_SANS = 'var(--font-display)'

function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase('es') + text.slice(1)
}

function kicker(data: SitePreview, content: PreviewContent): string {
  const what = capitalize(data.category?.trim() || content.label)
  const zone = data.zone?.trim()
  return zone ? `${what} en ${zone}` : what
}

function monogram(name: string): string {
  const words = name.split(/\s+/).filter((word) => /^\p{L}/u.test(word))
  const letters = words.slice(0, 2).map((word) => word.charAt(0).toLocaleUpperCase('es'))
  return letters.join('') || '·'
}

function jump(id: string) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
}

function Logo() {
  return <img src="/icon-192.png" alt="" width="36" height="36" className="h-9 w-9 shrink-0 rounded-lg" />
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-16 text-slate-900 sm:px-6 sm:pt-10">
      <header className="flex items-center gap-3">
        <Logo />
        <div className="leading-tight">
          <p className="text-sm font-bold text-slate-900">TyT Software & Solutions</p>
          <p className="text-xs text-slate-500">San Vito, Costa Rica</p>
        </div>
      </header>
      <div className="mt-16">
        <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
        <p className="mt-3 text-base text-slate-600">{text}</p>
        <a href="https://www.tytsoftware.com/" className="mt-6 inline-block font-semibold text-[#3b5bff] underline">
          {T.home}
        </a>
      </div>
    </div>
  )
}

function Strip({ name }: { name: string }) {
  return (
    <aside
      aria-label="Aviso de TyT"
      className="sticky top-0 z-50 border-b-2 border-red bg-paper pt-[env(safe-area-inset-top)] text-ink"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-2.5 sm:px-8">
        <img src="/icon-192.png" alt="" width="28" height="28" className="h-7 w-7 shrink-0 rounded-md" />
        <p className="min-w-0 text-[0.8125rem] leading-snug font-medium break-words">{T.strip(name)}</p>
      </div>
    </aside>
  )
}

function Tag() {
  return (
    <span className="mono-label inline-flex shrink-0 items-center rounded-full bg-paper px-2.5 py-1 text-[0.68rem] leading-none text-ink">
      {T.tag}
    </span>
  )
}

function Slot({ text, dark = false }: { text: string; dark?: boolean }) {
  return (
    <p
      className={`flex items-start gap-2.5 rounded-xl border border-dashed px-3 py-2.5 text-sm leading-snug ${
        dark ? 'border-white/45 bg-white/10 text-white' : 'border-(--mx-line) bg-(--mx-surface) text-(--mx-soft)'
      }`}
    >
      <Tag />
      <span className="min-w-0 pt-0.5">{text}</span>
    </p>
  )
}

function SampleButton({
  label,
  hint,
  onHint,
  variant = 'solid',
  icon = 'chat',
  full = false,
}: {
  label: string
  hint: string
  onHint: Hint
  variant?: 'solid' | 'light' | 'outline'
  icon?: 'chat' | 'map'
  full?: boolean
}) {
  const look =
    variant === 'light'
      ? 'bg-white text-(--mx-accent) hover:bg-white/90'
      : variant === 'outline'
        ? 'border border-(--mx-accent) text-(--mx-accent) hover:bg-(--mx-tint)'
        : 'bg-(--mx-accent) text-white hover:opacity-90'
  const Icon = icon === 'map' ? Navigation : MessageCircle
  return (
    <button
      type="button"
      onClick={() => onHint(hint)}
      className={`inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full font-bold transition ${look} ${
        full ? 'w-full px-3 text-[0.875rem]' : 'px-5 text-[0.95rem]'
      }`}
    >
      <Icon className="h-[1.1rem] w-[1.1rem] shrink-0" aria-hidden="true" />
      {label}
    </button>
  )
}

function Scene({ family }: { family: PreviewFamily }) {
  const ground = 'M-1400 150 V124 C-500 124 0 110 110 114 S 300 134 430 120 S 1000 112 1760 126 V150 Z'
  return (
    <svg
      viewBox="0 0 360 150"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[150px] w-full overflow-visible"
    >
      {family === 'hospedaje' && (
        <>
          <circle cx="286" cy="46" r="36" fill="var(--mx-glow)" opacity="0.22" />
          <circle cx="286" cy="46" r="21" fill="var(--mx-glow)" />
          <path
            d="M-1400 150 V98 C-600 98 -80 62 60 80 S 230 122 360 88 S 900 72 1760 98 V150 Z"
            fill="#fff"
            opacity="0.1"
          />
          <path d={ground} fill="#fff" opacity="0.16" />
          <path d="M52 116 L62 84 L72 116 Z" fill="#fff" opacity="0.45" />
          <path d="M196 120 L208 78 L220 120 Z" fill="#fff" opacity="0.55" />
          <path d="M224 122 L233 94 L242 122 Z" fill="#fff" opacity="0.4" />
          <path d="M90 90 L126 62 L162 90 Z" fill="#fff" />
          <rect x="99" y="88" width="54" height="28" fill="#fff" opacity="0.92" />
          <rect x="120" y="98" width="12" height="18" rx="1.5" fill="var(--mx-hero-from)" />
          <rect x="105" y="95" width="10" height="9" rx="1" fill="var(--mx-glow)" />
          <rect x="137" y="95" width="10" height="9" rx="1" fill="var(--mx-glow)" />
        </>
      )}
      {family === 'tours' && (
        <>
          <circle cx="66" cy="44" r="34" fill="var(--mx-glow)" opacity="0.22" />
          <circle cx="66" cy="44" r="19" fill="var(--mx-glow)" />
          <path d="M96 40 q5 -6 10 0 q5 -6 10 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
          <path d="M122 56 q4 -5 8 0 q4 -5 8 0" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          <path
            d="M-1400 150 V120 L70 120 L150 62 L194 98 L252 32 L340 120 L1760 120 V150 Z"
            fill="#fff"
            opacity="0.13"
          />
          <path d="M252 32 L265 52 L256 48 L250 55 L242 46 Z" fill="#fff" opacity="0.55" />
          <path d={ground} fill="#fff" opacity="0.18" />
          <path
            d="M170 150 C 204 134 148 122 190 106 S 236 86 244 58"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="2 6"
            opacity="0.85"
          />
          <path d="M252 32 V14" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M252 14 L267 19 L252 25 Z" fill="var(--mx-glow)" />
        </>
      )}
      {family === 'comida' && (
        <>
          <circle cx="180" cy="100" r="74" fill="var(--mx-glow)" opacity="0.16" />
          <rect x="-1400" y="122" width="3160" height="28" fill="#fff" opacity="0.14" />
          <path d="M165 50 c-7 -8 7 -12 0 -21" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <path d="M180 46 c-7 -8 7 -12 0 -21" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          <path d="M195 50 c-7 -8 7 -12 0 -21" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          <circle cx="180" cy="64" r="5" fill="#fff" />
          <path d="M130 116 A50 48 0 0 1 230 116 Z" fill="#fff" opacity="0.92" />
          <path d="M148 104 A34 32 0 0 1 176 78" fill="none" stroke="var(--mx-hero-to)" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <ellipse cx="180" cy="121" rx="66" ry="8" fill="#fff" />
          <path d="M268 96 h34 l-4 24 h-26 Z" fill="#fff" opacity="0.92" />
          <path d="M301 102 q13 5 -2 13" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.92" />
          <path d="M285 88 c-5 -6 5 -9 0 -16" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
          <path d="M74 86 V121 M66 86 V98 q0 6 8 6 q8 0 8 -6 V86" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <path d="M97 121 V104" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <path d="M95.8 104 V85 c7 3 9 10 9 19 Z" fill="#fff" opacity="0.8" />
        </>
      )}
      {family === 'comercio' && (
        <>
          <circle cx="306" cy="42" r="30" fill="var(--mx-glow)" opacity="0.2" />
          <circle cx="306" cy="42" r="15" fill="var(--mx-glow)" />
          <rect x="-1400" y="128" width="3160" height="22" fill="#fff" opacity="0.14" />
          <rect x="108" y="46" width="144" height="82" rx="4" fill="#fff" opacity="0.94" />
          <rect x="124" y="54" width="112" height="15" rx="3" fill="var(--mx-hero-from)" />
          <rect x="140" y="59.5" width="80" height="4" rx="2" fill="#fff" opacity="0.75" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} fill={i % 2 === 0 ? 'var(--mx-glow)' : 'var(--mx-hero-to)'}>
              <rect x={102 + i * 26} y="76" width="26" height="13" />
              <circle cx={115 + i * 26} cy="89" r="13" />
            </g>
          ))}
          <rect x="168" y="102" width="24" height="26" rx="2" fill="var(--mx-hero-from)" />
          <circle cx="187" cy="116" r="1.6" fill="var(--mx-glow)" />
          <rect x="120" y="106" width="38" height="16" rx="2" fill="var(--mx-hero-to)" opacity="0.4" />
          <rect x="202" y="106" width="38" height="16" rx="2" fill="var(--mx-hero-to)" opacity="0.4" />
          <rect x="272" y="114" width="14" height="14" rx="2" fill="#fff" opacity="0.7" />
          <circle cx="279" cy="104" r="11" fill="#fff" opacity="0.4" />
          <circle cx="72" cy="104" r="11" fill="#fff" opacity="0.4" />
          <rect x="65" y="114" width="14" height="14" rx="2" fill="#fff" opacity="0.7" />
        </>
      )}
    </svg>
  )
}

function PhotoSlot({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-(--mx-line) bg-(--mx-tint) text-(--mx-soft) ${className}`}
    >
      <Camera className="h-6 w-6" aria-hidden="true" />
      <span className="px-2 text-center text-xs font-semibold">{label}</span>
    </div>
  )
}

function Block({
  section,
  index,
  children,
}: {
  section: PreviewSection
  index: number
  children: ReactNode
}) {
  return (
    <section
      id={section.id}
      className={`scroll-mt-28 py-12 sm:py-16 ${index % 2 === 0 ? 'bg-(--mx-bg)' : 'bg-(--mx-surface)'}`}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <span className="block h-1 w-10 rounded-full bg-(--mx-accent)" aria-hidden="true" />
        <h2 className="mt-4 text-[1.7rem] leading-tight font-bold text-balance text-(--mx-ink) [font-family:var(--mx-display)] sm:text-4xl">
          {section.title}
        </h2>
        <div className="mt-4 max-w-xl">
          <Slot text={section.slot} />
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  )
}

function SectionBody({ section, data, onHint }: { section: PreviewSection; data: SitePreview; onHint: Hint }) {
  if (section.kind === 'cards') {
    return (
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
        {section.items.map((item) => (
          <li
            key={item}
            className="flex w-[84%] shrink-0 snap-center flex-col rounded-2xl border border-(--mx-line) bg-(--mx-surface) p-3 shadow-[0_6px_20px_-12px_rgb(0_0_0/0.35)] sm:w-auto"
          >
            <PhotoSlot label={T.photo} className="aspect-[4/3]" />
            <h3 className="mt-4 px-1 text-lg leading-snug font-bold text-balance text-(--mx-ink) [font-family:var(--mx-display)]">
              {item}
            </h3>
            <ul className="mt-3 mb-4 space-y-2 px-1">
              {section.facts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-lg border border-dashed border-(--mx-line) px-3 py-2 text-sm text-(--mx-soft)"
                >
                  {fact}
                </li>
              ))}
            </ul>
            <div className="mt-auto">
              <SampleButton label={section.action} hint={section.hint} onHint={onHint} variant="outline" full />
            </div>
          </li>
        ))}
      </ul>
    )
  }

  if (section.kind === 'menu') {
    return (
      <div className="max-w-2xl">
        <div className="grid gap-5 sm:grid-cols-2">
          {section.groups.map((group) => (
            <div key={group.name} className="rounded-2xl border border-(--mx-line) bg-(--mx-surface) p-5">
              <h3 className="text-lg font-bold text-(--mx-ink) [font-family:var(--mx-display)]">{group.name}</h3>
              <ul className="mt-3 space-y-3">
                {group.rows.map((row, i) => (
                  <li key={i} className="flex items-baseline gap-2 text-sm text-(--mx-soft)">
                    <span>{row}</span>
                    <span className="min-w-4 flex-1 border-b border-dotted border-(--mx-line)" aria-hidden="true" />
                    <span className="font-semibold text-(--mx-ink)">{section.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5">
          <SampleButton label={section.action} hint={section.hint} onHint={onHint} />
        </div>
      </div>
    )
  }

  if (section.kind === 'steps') {
    return (
      <ol className="grid max-w-3xl gap-3 sm:grid-cols-3">
        {section.steps.map((step, i) => (
          <li key={step} className="flex gap-3 rounded-2xl border border-(--mx-line) bg-(--mx-surface) p-4 sm:flex-col">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--mx-accent) text-sm font-bold text-white">
              {i + 1}
            </span>
            <p className="pt-1.5 text-[0.95rem] leading-snug text-(--mx-ink) sm:pt-0">{step}</p>
          </li>
        ))}
      </ol>
    )
  }

  if (section.kind === 'chips') {
    return (
      <ul className="flex flex-wrap gap-2.5">
        {section.chips.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-dashed border-(--mx-accent) bg-(--mx-tint) px-4 text-sm font-semibold text-(--mx-ink)"
          >
            <Icon className="h-[1.05rem] w-[1.05rem] text-(--mx-accent)" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    )
  }

  if (section.kind === 'hours') {
    return (
      <dl className="max-w-md divide-y divide-(--mx-line) rounded-2xl border border-(--mx-line) bg-(--mx-surface) px-5">
        {section.rows.map((row) => (
          <div key={row} className="flex items-center justify-between gap-3 py-3.5">
            <dt className="flex items-center gap-2 text-[0.95rem] font-semibold text-(--mx-ink)">
              <Clock className="h-4 w-4 shrink-0 text-(--mx-accent)" aria-hidden="true" />
              {row}
            </dt>
            <dd className="rounded-lg border border-dashed border-(--mx-line) px-3 py-1 text-sm text-(--mx-soft)">
              {section.value}
            </dd>
          </div>
        ))}
      </dl>
    )
  }

  if (section.kind === 'map') {
    const zone = data.zone?.trim()
    return (
      <div className="max-w-2xl">
        <div className="relative h-44 overflow-hidden rounded-2xl border border-dashed border-(--mx-line) bg-(--mx-tint)">
          <svg viewBox="0 0 320 176" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <g fill="none" stroke="#fff" strokeLinecap="round">
              <path d="M-10 122 C 70 96 120 150 190 112 S 290 60 340 82" strokeWidth="14" />
              <path d="M96 -10 C 110 50 80 100 120 190" strokeWidth="9" />
              <path d="M236 -10 C 220 60 262 110 240 190" strokeWidth="9" />
              <path d="M-10 44 C 80 30 180 62 340 22" strokeWidth="6" />
            </g>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-(--mx-accent) text-white shadow-lg">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            {zone && (
              <span className="rounded-full bg-(--mx-surface) px-3 py-1 text-sm font-bold text-(--mx-ink) shadow">
                {T.zone(zone)}
              </span>
            )}
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <SampleButton label={T.waze} hint={T.mapHint} onHint={onHint} icon="map" />
          <SampleButton label={T.maps} hint={T.mapHint} onHint={onHint} icon="map" variant="outline" />
        </div>
      </div>
    )
  }

  if (section.kind === 'photos') {
    return (
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {section.slots.map((slot) => (
          <li key={slot}>
            <PhotoSlot label={slot} className="aspect-square" />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <ul className="max-w-2xl space-y-2.5">
      {section.questions.map((question) => (
        <li key={question}>
          <details className="group rounded-2xl border border-(--mx-line) bg-(--mx-surface) px-4">
            <summary className="flex min-h-13 cursor-pointer list-none items-center justify-between gap-3 py-3 text-[0.95rem] font-semibold text-(--mx-ink) [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown
                className="h-5 w-5 shrink-0 text-(--mx-accent) transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <p className="mb-4 rounded-lg border border-dashed border-(--mx-line) px-3 py-2 text-sm text-(--mx-soft)">
              {T.answer}
            </p>
          </details>
        </li>
      ))}
    </ul>
  )
}

function Sample({ data, content, onHint }: { data: SitePreview; content: PreviewContent; onHint: Hint }) {
  const name = data.business_name.trim()
  const line = kicker(data, content)
  return (
    <div className="bg-(--mx-bg) text-(--mx-ink)">
      <header className="border-b border-(--mx-line) bg-(--mx-surface)">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-(--mx-accent) text-sm font-bold text-white">
              {monogram(name)}
            </span>
            <span className="min-w-0 truncate text-[0.95rem] font-bold text-(--mx-ink)">{name}</span>
          </div>
          <nav aria-label="Secciones de la muestra" className="hidden items-center gap-5 lg:flex">
            {content.sections.slice(0, 4).map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => jump(section.id)}
                className="min-h-11 cursor-pointer text-sm font-semibold text-(--mx-soft) transition hover:text-(--mx-accent)"
              >
                {section.nav}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-linear-to-br from-(--mx-hero-from) to-(--mx-hero-to) text-white">
        <div className="relative z-10 mx-auto max-w-5xl px-4 pt-10 pb-48 sm:px-8 sm:pt-16 sm:pb-52">
          <p className="text-[0.8rem] font-bold tracking-[0.14em] break-words text-white uppercase">{line}</p>
          <h1 className="mt-3 max-w-[18ch] text-[2.25rem] leading-[1.04] font-bold text-balance break-words [font-family:var(--mx-display)] sm:text-6xl">
            {name}
          </h1>
          <div className="mt-5 max-w-md">
            <Slot text={content.phrase} dark />
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <SampleButton label={content.cta} hint={T.ctaHint} onHint={onHint} variant="light" />
            <button
              type="button"
              onClick={() => jump(content.secondTarget)}
              className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/70 px-5 text-[0.95rem] font-bold text-white transition hover:bg-white/10"
            >
              {content.second}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <Scene family={data.family} />
      </section>

      <nav aria-label="Ir a una sección" className="border-b border-(--mx-line) bg-(--mx-surface) lg:hidden">
        <ul className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 sm:px-8">
          {content.sections.map((section) => (
            <li key={section.id} className="shrink-0">
              <button
                type="button"
                onClick={() => jump(section.id)}
                className="min-h-11 cursor-pointer rounded-full border border-(--mx-line) px-4 text-sm font-semibold whitespace-nowrap text-(--mx-ink)"
              >
                {section.nav}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {content.sections.map((section, index) => (
        <Block key={section.id} section={section} index={index}>
          <SectionBody section={section} data={data} onHint={onHint} />
        </Block>
      ))}

      <footer className="bg-(--mx-hero-from) py-10 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <p className="text-xl font-bold break-words [font-family:var(--mx-display)]">{name}</p>
          <p className="mt-1 text-sm break-words text-white/80">{line}</p>
          <div className="mt-5 max-w-md">
            <Slot text={T.footer} dark />
          </div>
        </div>
      </footer>
    </div>
  )
}

function Owner({ data }: { data: SitePreview }) {
  const name = data.business_name.trim()
  return (
    <section aria-labelledby="muestra-siguiente" className="bg-paper py-14 text-ink sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <p className="mono-label text-red-ink">{T.ownerLabel}</p>
        <h2 id="muestra-siguiente" className="display mt-4 text-4xl text-ink sm:text-6xl">
          {T.ownerTitle}
        </h2>
        <p className="mt-4 max-w-xl text-lg text-ink">{T.ownerText}</p>
        <p className="mt-3 max-w-xl text-base text-ink-soft">{T.ownerCall}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href={data.agenda_url}
            className="group mono-label inline-flex min-h-12 items-center justify-center gap-2 border border-red bg-red px-6 py-3.5 text-on-red transition-colors duration-200 hover:border-red-bright hover:bg-red-bright"
          >
            {T.agenda}
            <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </a>
          {CONTACT.whatsappActivo && (
            <a
              href={`${CONTACT.whatsappUrl}?text=${encodeURIComponent(T.whatsappText(name))}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label inline-flex min-h-12 items-center justify-center gap-2 border border-ink/60 px-6 py-3.5 text-ink transition-colors duration-200 hover:border-ink"
            >
              {T.whatsapp}
            </a>
          )}
        </div>
        <p className="mt-6 text-sm text-ink-soft">{T.signature}</p>
        <div className="mt-10 max-w-2xl space-y-3 border-t border-dashed border-line pt-6 text-sm leading-relaxed text-mist">
          <p>{T.honest}</p>
          <p>{T.privacy}</p>
        </div>
      </div>
    </section>
  )
}

export function SitePreviewPage() {
  const { token = '' } = useParams()
  const [state, setState] = useState<State>({ status: 'loading' })
  const [hint, setHint] = useState<string | null>(null)
  const asked = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  usePageMeta('Muestra de tu sitio | TyT', 'Muestra privada de TyT Software & Solutions.', { noindex: true })

  const content = state.status === 'ready' ? PREVIEWS[state.data.family] : null
  const background = content ? content.theme.bg : NEUTRAL

  useEffect(() => {
    const root = document.documentElement
    const before = [root.style.background, document.body.style.background, document.body.style.color]
    root.style.background = background
    document.body.style.background = background
    document.body.style.color = '#0f172a'
    return () => {
      ;[root.style.background, document.body.style.background, document.body.style.color] = before
    }
  }, [background])

  useEffect(() => {
    if (asked.current) return
    asked.current = true
    loadSitePreview(token, window.location.hash === '#equipo')
      .then((data) => setState(data ? { status: 'ready', data } : { status: 'missing' }))
      .catch(() => setState({ status: 'error' }))
  }, [token])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function showHint(text: string) {
    window.clearTimeout(timer.current)
    setHint(text)
    timer.current = window.setTimeout(() => setHint(null), 5000)
  }

  if (state.status !== 'ready' || !content) {
    return (
      <div className="min-h-svh bg-slate-50 text-slate-900 normal-case">
        {state.status === 'loading' && (
          <p className="mx-auto max-w-xl px-4 pt-24 text-base text-slate-500 sm:px-6">{T.loading}</p>
        )}
        {state.status === 'missing' && <Message title={T.missingTitle} text={T.missingText} />}
        {state.status === 'error' && <Message title={T.errorTitle} text={T.errorText} />}
      </div>
    )
  }

  const { theme } = content
  const vars = {
    '--mx-bg': theme.bg,
    '--mx-surface': theme.surface,
    '--mx-tint': theme.tint,
    '--mx-ink': theme.ink,
    '--mx-soft': theme.soft,
    '--mx-line': theme.line,
    '--mx-accent': theme.accent,
    '--mx-hero-from': theme.heroFrom,
    '--mx-hero-to': theme.heroTo,
    '--mx-glow': theme.glow,
    '--mx-display': theme.serif ? DISPLAY_SERIF : DISPLAY_SANS,
  } as CSSProperties

  return (
    <div lang="es" className="min-h-svh normal-case" style={vars}>
      <Strip name={state.data.business_name.trim()} />
      <main>
        <Sample data={state.data} content={content} onHint={showHint} />
        <Owner data={state.data} />
      </main>
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        {hint && (
          <p className="max-w-md rounded-xl border border-red bg-paper px-4 py-3 text-sm leading-snug text-ink shadow-2xl">
            {hint}
          </p>
        )}
      </div>
    </div>
  )
}
