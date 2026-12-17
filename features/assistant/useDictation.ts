import { assistantAudio } from '~/shared/assistantAudio'
import { encodeDictation } from './encodeDictation'

export function useDictation(onTranscript: (text: string) => void) {
  let session: AbortController | undefined
  let recorder: MediaRecorder | undefined
  let timer: ReturnType<typeof setTimeout> | undefined
  const supported = ref(false)
  const state = ref<'idle' | 'preparing' | 'listening' | 'finishing'>('idle')
  const notice = ref('')
  const busy = computed(() => state.value !== 'idle')
  const label = computed(() =>
    state.value === 'listening' ? 'Stop dictation' : 'Dictate in English'
  )

  onMounted(() => {
    supported.value =
      typeof MediaRecorder !== 'undefined' &&
      typeof OfflineAudioContext !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia)
  })

  function finish() {
    session?.abort()
    session = undefined
    clearTimeout(timer)
    if (recorder?.state === 'recording') recorder.stop()
    recorder?.stream.getTracks().forEach((track) => track.stop())
    recorder = undefined
    state.value = 'idle'
  }

  function cancel() {
    finish()
    notice.value = ''
  }

  async function transcribe(recording: Blob, signal: AbortSignal) {
    if (signal.aborted) return
    clearTimeout(timer)
    recorder?.stream.getTracks().forEach((track) => track.stop())
    state.value = 'finishing'
    notice.value = 'Transcribing with OpenAI…'

    try {
      if (!recording.size) {
        notice.value = 'No audio recorded. Try again.'
        return
      }

      const body = await encodeDictation(recording)
      const response = await fetch('/api/assistant/transcribe', {
        method: 'POST',
        body,
        signal
      })
      if (signal.aborted) return
      if (response.status === 429) {
        notice.value =
          'Dictation limit reached. Try again later or type your question.'
        return
      }
      if (!response.ok) throw new Error('Transcription failed')

      const { text } = (await response.json()) as { text: string }
      if (signal.aborted) return
      if (text) onTranscript(text)
      notice.value = text
        ? 'Review your question before sending.'
        : 'No speech detected. Try again.'
    } catch {
      if (!signal.aborted)
        notice.value =
          'Could not transcribe the recording. Try again or type your question.'
    } finally {
      if (!signal.aborted) finish()
    }
  }

  async function toggle() {
    if (state.value === 'listening') {
      if (recorder?.state === 'recording') recorder.stop()
      return
    }
    if (busy.value || !supported.value) return

    session = new AbortController()
    const { signal } = session
    state.value = 'preparing'
    notice.value = 'Waiting for microphone access…'
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { channelCount: 1 }
      })
      if (signal.aborted) {
        stream.getTracks().forEach((track) => track.stop())
        return
      }

      try {
        recorder = new MediaRecorder(stream)
      } catch (error) {
        stream.getTracks().forEach((track) => track.stop())
        throw error
      }
      const chunks: Blob[] = []
      recorder.ondataavailable = ({ data }) => chunks.push(data)
      recorder.onstop = () => {
        void transcribe(new Blob(chunks, { type: chunks[0]?.type }), signal)
      }
      recorder.onerror = () => {
        if (signal.aborted) return
        finish()
        notice.value = 'Recording failed. Try again or type your question.'
      }
      recorder.start()
      const active = recorder
      timer = setTimeout(() => {
        if (active.state === 'recording') active.stop()
      }, assistantAudio.maxSeconds * 1000)
      state.value = 'listening'
      notice.value = 'Recording in English…'
    } catch (error) {
      if (signal.aborted) return
      finish()
      notice.value =
        error instanceof DOMException && error.name === 'NotAllowedError'
          ? 'Microphone access was blocked. Check this site’s permissions.'
          : 'Could not start the microphone. Try again or type your question.'
    }
  }

  onBeforeUnmount(cancel)

  return { busy, cancel, label, notice, state, supported, toggle }
}
