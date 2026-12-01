export interface OptOut {
  business_name: string | null
  done: boolean
}

const TOKEN = /^[A-Za-z0-9_-]{24}$/

async function rpc(name: string, token: string): Promise<OptOut | null> {
  const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
  if (!url || !key) throw new Error('config')
  const res = await fetch(`${url}/rest/v1/rpc/${name}`, {
    method: 'POST',
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_token: token }),
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return (await res.json()) as OptOut | null
}

export async function loadOptOut(token: string): Promise<OptOut | null> {
  if (!TOKEN.test(token)) return null
  return rpc('public_optout', token)
}

export async function confirmOptOut(token: string): Promise<OptOut | null> {
  if (!TOKEN.test(token)) return null
  return rpc('confirm_optout', token)
}
