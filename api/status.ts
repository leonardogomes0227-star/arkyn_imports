import type { VercelRequest, VercelResponse } from '@vercel/node'

const SB = process.env.SUPABASE_URL
const SK = process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY
const ADMINS = (process.env.ADMIN_EMAILS || 'admin@arkyn.com').split(',').map(s => s.trim().toLowerCase())

// Mostra ao dono (logado no painel) o que ainda falta ligar. Só devolve sim/não, nunca os valores.
export default async function handler(req: VercelRequest, res: VercelResponse) {
  const token = String(req.headers.authorization ?? '').replace(/^Bearer /i, '')
  if (!token || !SB || !SK) return res.status(401).json({ error: 'Entre no painel.' })
  const u = await fetch(`${SB}/auth/v1/user`, { headers: { apikey: SK, Authorization: `Bearer ${token}` } }).then(r => (r.ok ? r.json() : null)).catch(() => null)
  if (!u?.email || !ADMINS.includes(String(u.email).toLowerCase())) return res.status(401).json({ error: 'Sem permissão.' })
  res.setHeader('Cache-Control', 'no-store')
  res.json({ payment: !!process.env.MP_ACCESS_TOKEN, shipping: !!process.env.MELHOR_ENVIO_TOKEN })
}
