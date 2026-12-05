type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[][]; loaded?: boolean; version?: string; callMethod?: (...args: unknown[]) => void }

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

export type MetaEvent = 'Lead' | 'Schedule' | 'Contact'
export type Consent = 'si' | 'no' | null

const CONSENT_KEY = 'tyt:medicion'

export function pixelConfigured(): boolean {
  const id = import.meta.env.VITE_META_PIXEL_ID as string | undefined
  return Boolean(id && /^\d{6,20}$/.test(id))
}

export function readConsent(): Consent {
  try {
    const value = localStorage.getItem(CONSENT_KEY)
    return value === 'si' || value === 'no' ? value : null
  } catch {
    return null
  }
}

export function saveConsent(value: 'si' | 'no'): void {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    return
  }
}

/**
 * Pixel de Meta, apagado. Solo carga si existe VITE_META_PIXEL_ID en el
 * entorno de Vercel y la persona tocó «Aceptar» en el aviso de medición.
 * El identificador nunca va en el código.
 *
 * Sin coincidencia avanzada: init no lleva correo ni teléfono y ningún
 * evento lleva parámetros. autoConfig apagado para que el Pixel no lea
 * botones ni formularios por su cuenta. La coincidencia avanzada automática
 * también se apaga en el administrador de eventos de Meta.
 *
 * Para encenderlo hace falta además abrir la política de seguridad en
 * vercel.json y public/_headers (script-src y connect-src a
 * connect.facebook.net, img-src a www.facebook.com) y decirlo en la
 * política de privacidad.
 */
export function loadMetaPixel(): void {
  const id = import.meta.env.VITE_META_PIXEL_ID as string | undefined
  if (!id || !pixelConfigured() || readConsent() !== 'si' || window.fbq) return

  const fbq: Fbq = (...args: unknown[]) => {
    if (fbq.callMethod) fbq.callMethod(...args)
    else fbq.queue?.push(args)
  }
  fbq.queue = []
  fbq.loaded = true
  fbq.version = '2.0'
  window.fbq = fbq
  window._fbq = fbq

  const script = document.createElement('script')
  script.async = true
  script.src = 'https://connect.facebook.net/en_US/fbevents.js'
  document.head.appendChild(script)

  fbq('set', 'autoConfig', false, id)
  fbq('init', id)
  fbq('track', 'PageView')
}

export function trackMeta(event: MetaEvent): void {
  try {
    window.fbq?.('track', event)
  } catch {
    return
  }
}
