import { getRequestWebStream, isError, type H3Event } from 'h3'
import { assistantAudio, maxAssistantAudioBytes } from '~/shared/assistantAudio'
import {
  reserveTranscriptionSlot,
  transcriptionRequestLimit,
  transcriptionWindowMs
} from '../../utils/assistantTranscriptionQuota'
const requests: { ip: string; time: number }[] = []
let activeRequests = 0

function assertCapacity(ip: string) {
  const now = Date.now()
  while (requests[0] && now - requests[0].time >= transcriptionWindowMs) {
    requests.shift()
  }
  if (
    activeRequests >= 3 ||
    requests.length >= transcriptionRequestLimit ||
    requests.filter((request) => request.ip === ip).length >= 5
  ) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Dictation limit reached.'
    })
  }
}

function invalidAudio() {
  return createError({
    statusCode: 400,
    statusMessage: 'Invalid dictation audio.'
  })
}

async function readAudio(event: H3Event) {
  const { headerBytes, sampleBytes, sampleRate } = assistantAudio
  const length = Number(getRequestHeader(event, 'content-length'))
  if (
    !Number.isSafeInteger(length) ||
    length <= headerBytes ||
    length % sampleBytes !== 0
  ) {
    throw invalidAudio()
  }
  if (length > maxAssistantAudioBytes) {
    throw createError({
      statusCode: 413,
      statusMessage: 'Dictation audio is too large.'
    })
  }

  const stream = getRequestWebStream(event)
  if (!stream) throw invalidAudio()
  const bytes = new Uint8Array(length)
  let offset = 0
  for await (const chunk of stream as ReadableStream<Uint8Array>) {
    if (offset + chunk.byteLength > length) throw invalidAudio()
    bytes.set(chunk, offset)
    offset += chunk.byteLength
  }

  const wav = new DataView(bytes.buffer)
  if (
    offset !== length ||
    wav.getUint32(0) !== 0x52494646 ||
    wav.getUint32(4, true) !== length - 8 ||
    wav.getUint32(8) !== 0x57415645 ||
    wav.getUint32(12) !== 0x666d7420 ||
    wav.getUint32(16, true) !== 16 ||
    wav.getUint16(20, true) !== 1 ||
    wav.getUint16(22, true) !== 1 ||
    wav.getUint32(24, true) !== sampleRate ||
    wav.getUint32(28, true) !== sampleRate * sampleBytes ||
    wav.getUint16(32, true) !== sampleBytes ||
    wav.getUint16(34, true) !== sampleBytes * 8 ||
    wav.getUint32(36) !== 0x64617461 ||
    wav.getUint32(40, true) !== length - headerBytes
  ) {
    throw invalidAudio()
  }
  return bytes
}

export default defineEventHandler(async (event) => {
  if (getRequestHeader(event, 'origin') !== getRequestURL(event).origin) {
    throw createError({
      statusCode: 403,
      statusMessage: 'Invalid dictation origin.'
    })
  }
  if (getRequestHeader(event, 'content-type') !== assistantAudio.contentType) {
    throw createError({
      statusCode: 415,
      statusMessage: 'Unsupported dictation format.'
    })
  }

  const { openaiApiKey } = useRuntimeConfig(event)
  if (!openaiApiKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Dictation is unavailable.'
    })
  }

  const ip =
    (process.env.VERCEL
      ? getRequestHeader(event, 'x-vercel-forwarded-for')
      : undefined) ??
    getRequestIP(event) ??
    'unknown'
  assertCapacity(ip)
  const bytes = await readAudio(event)
  assertCapacity(ip)
  requests.push({ ip, time: Date.now() })
  activeRequests++
  try {
    await reserveTranscriptionSlot()
    const body = new FormData()
    body.set(
      'file',
      new Blob([bytes], { type: assistantAudio.contentType }),
      'question.wav'
    )
    body.set('model', 'gpt-transcribe')
    body.append('languages[]', 'en')
    const response = await fetch(
      'https://api.openai.com/v1/audio/transcriptions',
      {
        method: 'POST',
        headers: { Authorization: `Bearer ${openaiApiKey}` },
        body,
        signal: AbortSignal.timeout(20_000)
      }
    )
    if (!response.ok) {
      console.warn(
        'OpenAI dictation request failed with status',
        response.status
      )
      throw new Error('OpenAI rejected dictation')
    }

    const { text } = (await response.json()) as { text?: unknown }
    if (typeof text !== 'string')
      throw new Error('Invalid transcription response')
    return { text: text.trim() }
  } catch (error) {
    if (isError(error)) throw error
    throw createError({
      statusCode: 502,
      statusMessage: 'Dictation failed. Try again.'
    })
  } finally {
    activeRequests--
  }
})
