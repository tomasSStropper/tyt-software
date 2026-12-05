import { CONTACT } from '../i18n/dictionary'
import { readOrigin, type Origin } from './utm'

export interface Lead {
  full_name: string
  email: string | null
  phone: string | null
  message: string
  company?: string | null
}

export type SubmitResult = { ok: true } | { ok: false; fallback: 'mailto' } | { ok: false; error: string }

/**
 * Inserta el lead en public.leads vía la API REST de Supabase.
 * Sin variables de entorno degrada a mailto: — nunca claves en el código.
 * `fallbackOrigin` se usa solo si la persona llegó sin utm_* en la dirección.
 * Si la base rechaza la empresa, se reintenta sin ella; si rechaza el origen, sin él.
 */
export async function submitLead(lead: Lead, fallbackOrigin: Origin = {}): Promise<SubmitResult> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

  if (!url || !key) {
    openMailto(lead)
    return { ok: false, fallback: 'mailto' }
  }

  // el cliente no es de fiar: se recorta aquí también, no solo en el <input>
  lead = {
    full_name: lead.full_name.slice(0, 120),
    email: lead.email?.slice(0, 160) ?? null,
    phone: lead.phone?.slice(0, 40) ?? null,
    message: lead.message.slice(0, 2000),
    company: lead.company?.slice(0, 120) || null,
  }

  const send = (body: Record<string, unknown>) =>
    fetch(`${url}/rest/v1/leads`, {
      method: 'POST',
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(body),
    })

  try {
    const { company, ...rest } = lead
    const base = { ...rest, source: 'web' }
    const remembered = readOrigin()
    const origin = Object.keys(remembered).length > 0 ? remembered : fallbackOrigin
    const hasOrigin = Object.keys(origin).length > 0
    const withOrigin = hasOrigin ? { ...base, metadata: origin } : base
    let res = await send(company ? { ...withOrigin, company } : withOrigin)
    if (!res.ok && company) res = await send(withOrigin)
    if (!res.ok && hasOrigin) res = await send(base)
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` }
    return { ok: true }
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'network' }
  }
}

function openMailto(lead: Lead) {
  const subject = encodeURIComponent(`Consulta de ${lead.full_name} — tytsoftware.com`)
  const body = encodeURIComponent(
    `${lead.message}\n\n—\n${lead.full_name}\n${lead.email ?? lead.phone ?? ''}`,
  )
  window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
}
