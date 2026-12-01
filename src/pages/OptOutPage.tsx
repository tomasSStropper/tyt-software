import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CircleCheck } from 'lucide-react'
import { confirmOptOut, loadOptOut } from '../lib/optout'
import { usePageMeta } from '../lib/usePageMeta'

type State =
  | { status: 'loading' }
  | { status: 'missing' }
  | { status: 'error' }
  | { status: 'ask'; name: string | null }
  | { status: 'done' }

function Header() {
  return (
    <header className="flex items-center gap-3">
      <img src="/icon-192.png" alt="" width="36" height="36" className="h-9 w-9 shrink-0 rounded-lg" />
      <div className="leading-tight">
        <p className="text-sm font-bold text-slate-900">TyT Software & Solutions</p>
        <p className="text-xs text-slate-500">San Vito, Costa Rica</p>
      </div>
    </header>
  )
}

function Message({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-16">
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-3 text-base text-slate-600">{text}</p>
      <a href="https://www.tytsoftware.com/" className="mt-6 inline-block font-semibold text-[#3b5bff] underline">
        Ir a tytsoftware.com
      </a>
    </div>
  )
}

export function OptOutPage() {
  const { token = '' } = useParams()
  const [state, setState] = useState<State>({ status: 'loading' })
  const [busy, setBusy] = useState(false)
  const asked = useRef(false)

  usePageMeta('No me escriban más | TyT', 'Dejar de recibir correos de TyT Software & Solutions.', { noindex: true })

  useEffect(() => {
    const root = document.documentElement
    const before = [root.style.background, document.body.style.background, document.body.style.color]
    root.style.background = '#f8fafc'
    document.body.style.background = '#f8fafc'
    document.body.style.color = '#0f172a'
    return () => {
      ;[root.style.background, document.body.style.background, document.body.style.color] = before
    }
  }, [])

  useEffect(() => {
    if (asked.current) return
    asked.current = true
    loadOptOut(token)
      .then((data) => {
        if (!data) setState({ status: 'missing' })
        else setState(data.done ? { status: 'done' } : { status: 'ask', name: data.business_name })
      })
      .catch(() => setState({ status: 'error' }))
  }, [token])

  async function confirm() {
    if (busy) return
    setBusy(true)
    try {
      const data = await confirmOptOut(token)
      setState(data ? { status: 'done' } : { status: 'missing' })
    } catch {
      setState({ status: 'error' })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="min-h-svh bg-slate-50 text-slate-900 normal-case">
      <div className="mx-auto max-w-xl px-4 pt-6 pb-16 sm:px-6 sm:pt-10">
        <Header />
        {state.status === 'loading' && <p className="mt-16 text-base text-slate-500">Cargando…</p>}
        {state.status === 'missing' && (
          <Message
            title="Este enlace no está disponible"
            text="Puede que esté incompleto. Si no querés recibir más correos nuestros, respondé «no» al correo y listo."
          />
        )}
        {state.status === 'error' && (
          <Message
            title="No se pudo completar"
            text="Probá de nuevo en un minuto. Si sigue igual, respondé «no» al correo o escribinos a tomas@tytsoftware.com."
          />
        )}
        {state.status === 'ask' && (
          <div className="mt-16">
            {state.name && <p className="text-sm font-semibold text-[#3b5bff] break-words">{state.name}</p>}
            <h1 className="mt-2 text-2xl font-bold text-balance text-slate-900">¿Querés que no te escribamos más?</h1>
            <p className="mt-3 text-base text-slate-600">Si tocás el botón, no te volvemos a escribir.</p>
            <button
              type="button"
              onClick={confirm}
              disabled={busy}
              className="mt-6 flex min-h-12 w-full items-center justify-center rounded-xl bg-[#3b5bff] px-5 text-base font-bold text-white transition hover:bg-[#2a44e6] disabled:opacity-60"
            >
              {busy ? 'Un momento…' : 'No me escriban más'}
            </button>
            <a href="https://www.tytsoftware.com/" className="mt-5 inline-block text-sm font-semibold text-slate-600 underline">
              Dejarlo como está
            </a>
          </div>
        )}
        {state.status === 'done' && (
          <div className="mt-16">
            <CircleCheck className="h-8 w-8 text-emerald-600" aria-hidden="true" />
            <h1 className="mt-3 text-2xl font-bold text-slate-900">Listo. No te volvemos a escribir.</h1>
            <p className="mt-3 text-base text-slate-600">
              Si algún día querés hablar con nosotros, escribinos a tomas@tytsoftware.com.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
