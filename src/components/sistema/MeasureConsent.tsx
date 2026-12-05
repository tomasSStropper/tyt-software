import { Link } from 'react-router-dom'

/** Aviso de medición: «Rechazar» pesa lo mismo que «Aceptar». */
export function MeasureConsent({ onChoose }: { onChoose: (value: 'si' | 'no') => void }) {
  return (
    <div
      role="region"
      aria-label="Aviso de medición de anuncios"
      className="fixed inset-x-0 bottom-0 z-60 border-t border-line bg-paper-deep px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
          Usamos el Pixel de Meta para medir nuestros anuncios, solo si lo aceptás. Si lo rechazás, la página funciona
          igual.{' '}
          <Link to="/privacidad" className="text-ink underline underline-offset-2 hover:text-red-ink">
            Política de privacidad
          </Link>
        </p>
        <div className="grid grid-cols-2 gap-3 md:flex md:shrink-0">
          <button
            type="button"
            onClick={() => onChoose('no')}
            className="min-h-12 border border-ink px-6 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
          >
            Rechazar
          </button>
          <button
            type="button"
            onClick={() => onChoose('si')}
            className="min-h-12 border border-ink bg-ink px-6 text-sm font-semibold text-paper transition-colors duration-200 hover:bg-ink-soft"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  )
}
