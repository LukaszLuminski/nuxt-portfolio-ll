export const assistantQuotaWindowMs = 60 * 60 * 1000
export const assistantQuotaLimits = { transcription: 30, text: 60 } as const

const reserveSlotScript = `
local time = redis.call('TIME')
local now = time[1] * 1000 + math.floor(time[2] / 1000)
local window = tonumber(ARGV[1])
redis.call('ZREMRANGEBYSCORE', KEYS[1], '-inf', now - window)
if redis.call('ZCARD', KEYS[1]) >= tonumber(ARGV[2]) then
  return 0
end
redis.call('ZADD', KEYS[1], now, ARGV[3])
redis.call('PEXPIRE', KEYS[1], window)
return 1
`

export async function reserveAssistantSlot(
  kind: keyof typeof assistantQuotaLimits
) {
  const { KV_REST_API_URL: url, KV_REST_API_TOKEN: token } = process.env
  if (!url && !token && import.meta.dev && !process.env.VERCEL) return

  let allowed: unknown
  try {
    if (!url || !token) throw new Error('Missing Redis configuration')
    const endpoint = new URL(url)
    if (endpoint.protocol !== 'https:') throw new Error('Insecure Redis URL')

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify([
        'EVAL',
        reserveSlotScript,
        '1',
        `nuxt-portfolio-ll:assistant:${kind}:v1`,
        String(assistantQuotaWindowMs),
        String(assistantQuotaLimits[kind]),
        crypto.randomUUID()
      ]),
      redirect: 'error',
      signal: AbortSignal.timeout(2000)
    })
    if (!response.ok) throw new Error('Redis rejected the request')
    const { result } = (await response.json()) as { result?: unknown }
    if (result !== 0 && result !== 1) throw new Error('Invalid quota response')
    allowed = result
  } catch {
    console.warn('Shared portfolio assistant quota is unavailable:', kind)
    throw createError({
      statusCode: 503,
      statusMessage: 'The portfolio assistant is unavailable.'
    })
  }

  if (allowed === 0) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Assistant request limit reached.'
    })
  }
}
