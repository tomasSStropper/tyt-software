type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[][]; loaded?: boolean; version?: string; callMethod?: (...args: unknown[]) => void }

declare global {
  interface Window {
    fbq?: Fbq
    _fbq?: Fbq
  }
}

export type MetaEvent = 'Lead' | 'Schedule' | 'Contact'

/**
 * Pixel de Meta, apagado. Solo carga si existe VITE_META_PIXEL_ID en el
 * entorno de Vercel; el identificador nunca va en el código.
 *
 * Para encenderlo hace falta además abrir la política de seguridad en
 * vercel.json y public/_headers (script-src y connect-src a
 * connect.facebook.net, img-src a www.facebook.com) y decirlo en la
 * política de privacidad.
 */
export function loadMetaPixel(): void {
  const id = import.meta.env.VITE_META_PIXEL_ID as string | undefined
  if (!id || !/^\d{6,20}$/.test(id) || window.fbq) return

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
