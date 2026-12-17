import { assistantAudio } from '~/shared/assistantAudio'

export async function encodeDictation(recording: Blob) {
  const { sampleRate, maxSeconds, headerBytes, sampleBytes, contentType } =
    assistantAudio
  const context = new OfflineAudioContext(
    1,
    sampleRate * maxSeconds,
    sampleRate
  )
  const audio = await context.decodeAudioData(await recording.arrayBuffer())
  const samples = audio.getChannelData(0).subarray(0, sampleRate * maxSeconds)
  const dataLength = samples.length * sampleBytes
  const wav = new ArrayBuffer(headerBytes + dataLength)
  const header = new DataView(wav)

  header.setUint32(0, 0x52494646) // RIFF
  header.setUint32(4, wav.byteLength - 8, true)
  header.setUint32(8, 0x57415645) // WAVE
  header.setUint32(12, 0x666d7420) // fmt
  header.setUint32(16, 16, true)
  header.setUint16(20, 1, true) // PCM
  header.setUint16(22, 1, true) // Mono
  header.setUint32(24, sampleRate, true)
  header.setUint32(28, sampleRate * sampleBytes, true)
  header.setUint16(32, sampleBytes, true)
  header.setUint16(34, 16, true)
  header.setUint32(36, 0x64617461) // data
  header.setUint32(40, dataLength, true)

  for (const [index, sample] of samples.entries()) {
    const clamped = Math.max(-1, Math.min(1, sample))
    header.setInt16(headerBytes + index * sampleBytes, clamped * 32767, true)
  }

  return new Blob([wav], { type: contentType })
}
