import { useEffect, useRef, useState } from 'react'
import { BellRing, CalendarCheck } from 'lucide-react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type Step =
  | { kind: 'in'; text: string; time: string }
  | { kind: 'out'; text: string; time: string }
  | { kind: 'event'; text: string; tone: 'done' | 'human' }

const STEPS: Step[] = [
  { kind: 'in', text: 'Hola, ¿tienen espacio el sábado para 4 personas?', time: '9:47 p. m.' },
  {
    kind: 'out',
    text: '¡Hola! Soy el asistente automático del negocio. El sábado hay espacio a las 9 a. m. y a las 2 p. m. ¿Cuál te sirve?',
    time: '9:47 p. m.',
  },
  { kind: 'in', text: 'A las 9', time: '9:48 p. m.' },
  {
    kind: 'out',
    text: 'Listo, quedó apartado el sábado a las 9 a. m. para 4. El viernes te mando un recordatorio.',
    time: '9:48 p. m.',
  },
  { kind: 'event', text: 'Cita en tu agenda · sábado 9 a. m.', tone: 'done' },
  { kind: 'in', text: '¿Me hacen precio de grupo?', time: '9:49 p. m.' },
  {
    kind: 'out',
    text: 'Eso lo ve una persona del equipo. Ya le avisé y te escribe en cuanto pueda.',
    time: '9:49 p. m.',
  },
  { kind: 'event', text: 'Te necesita · pregunta por precio de grupo', tone: 'human' },
]

const PAUSE: Record<Step['kind'], number> = { in: 1300, out: 1900, event: 1500 }
const TYPING = 1100
const RESTART = 5200

function Bubble({ step }: { step: Step }) {
  if (step.kind === 'event') {
    const Icon = step.tone === 'done' ? CalendarCheck : BellRing
    return (
      <div
        className={`chat-pop mono-label mx-auto flex items-center gap-2 border px-3 py-2 ${
          step.tone === 'done' ? 'border-line text-ink-soft' : 'border-red bg-red text-on-red'
        }`}
      >
        <Icon size={13} aria-hidden="true" />
        {step.text}
      </div>
    )
  }
  const out = step.kind === 'out'
  return (
    <div className={`chat-pop flex max-w-[86%] flex-col ${out ? 'self-end items-end' : 'self-start items-start'}`}>
      <p
        className={`px-3.5 py-2.5 text-[0.93rem] leading-snug ${
          out ? 'bg-red text-on-red' : 'border border-line bg-paper-lift text-ink'
        }`}
      >
        {step.text}
      </p>
      <span className="mt-1 text-[0.7rem] text-mist">{step.time}</span>
    </div>
  )
}

function Typing() {
  return (
    <div className="chat-pop flex gap-1 self-end bg-red px-3.5 py-3" aria-hidden="true">
      <i className="chat-dot" />
      <i className="chat-dot" style={{ animationDelay: '0.15s' }} />
      <i className="chat-dot" style={{ animationDelay: '0.3s' }} />
    </div>
  )
}

/** Conversación de ejemplo que se responde sola. Se pausa fuera de pantalla. */
export function ChatDemo() {
  const reduced = useReducedMotion()
  const [shown, setShown] = useState(reduced ? STEPS.length : 0)
  const [typing, setTyping] = useState(false)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver((entries) => setVisible(entries[0].isIntersecting), { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (reduced) {
      setShown(STEPS.length)
      setTyping(false)
      return
    }
    if (!visible) return
    if (shown >= STEPS.length) {
      const id = window.setTimeout(() => setShown(0), RESTART)
      return () => window.clearTimeout(id)
    }
    const next = STEPS[shown]
    if (next.kind === 'out' && !typing) {
      const id = window.setTimeout(() => setTyping(true), 500)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(
      () => {
        setTyping(false)
        setShown((n) => n + 1)
      },
      next.kind === 'out' ? TYPING : shown === 0 ? 600 : PAUSE[STEPS[shown - 1].kind],
    )
    return () => window.clearTimeout(id)
  }, [shown, typing, visible, reduced])

  return (
    <figure ref={ref} className="relative mx-auto w-full max-w-[400px]">
      <div className="border border-line bg-paper-deep">
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center bg-red font-display text-sm font-bold text-on-red" aria-hidden="true">
              TN
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold text-ink">Tu negocio</p>
              <p className="flex items-center gap-1.5 text-xs text-mist">
                <span className="h-1.5 w-1.5 rounded-full bg-led" aria-hidden="true" />
                Asistente automático
              </p>
            </div>
          </div>
          <span className="mono-label border border-red-ink px-2 py-1 text-red-ink">Ejemplo</span>
        </div>

        <div className="flex h-[440px] flex-col justify-end gap-3 overflow-hidden px-4 py-5" aria-hidden="true">
          {STEPS.slice(0, shown).map((step, i) => (
            <Bubble key={`${i}-${step.kind}`} step={step} />
          ))}
          {typing && <Typing />}
        </div>
      </div>
      <figcaption className="sr-only">
        Ejemplo de conversación. Un cliente escribe a las 9:47 de la noche para pedir espacio el sábado. El asistente
        automático ofrece dos horarios, aparta el de las 9 de la mañana y agenda la cita. Cuando el cliente pide precio de
        grupo, el asistente le dice que una persona del equipo le va a escribir y avisa al dueño.
      </figcaption>
    </figure>
  )
}
