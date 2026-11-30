export type PreviewFamily = 'hospedaje' | 'tours' | 'comida' | 'comercio'

export interface SitePreview {
  business_name: string
  family: PreviewFamily
  category: string | null
  zone: string | null
  agenda_url: string
}

const TOKEN = /^[A-Za-z0-9_-]{24}$/
const FAMILIES: PreviewFamily[] = ['hospedaje', 'tours', 'comida', 'comercio']

function seen(token: string): boolean {
  try {
    const key = `muestra:${token}`
    if (sessionStorage.getItem(key)) return true
    sessionStorage.setItem(key, '1')
  } catch {
    return false
  }
  return false
}

export async function loadSitePreview(token: string, team: boolean): Promise<SitePreview | null> {
  if (!TOKEN.test(token)) return null
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (!url || !key) throw new Error('config')
  const res = await fetch(`${url}/rest/v1/rpc/public_site_preview`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_token: token, p_count: !team && !seen(token) }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = (await res.json()) as SitePreview | null
  if (!data || typeof data.business_name !== 'string' || !data.business_name.trim()) return null
  return { ...data, family: FAMILIES.includes(data.family) ? data.family : 'comercio' }
}
