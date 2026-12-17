export const assistantAudio = {
  sampleRate: 16_000,
  maxSeconds: 20,
  headerBytes: 44,
  sampleBytes: 2,
  contentType: 'audio/wav'
} as const

export const maxAssistantAudioBytes =
  assistantAudio.headerBytes +
  assistantAudio.sampleRate *
    assistantAudio.sampleBytes *
    assistantAudio.maxSeconds
