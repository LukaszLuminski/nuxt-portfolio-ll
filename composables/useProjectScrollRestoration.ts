import {
  calculateProjectReturnScrollTop,
  clearPrivacyReturnPosition,
  clearProjectReturnState,
  getPrivacyReturnScrollY,
  getProjectReturnState,
  type ProjectReturnState
} from '~/utils/portfolioNavigation'

function getCardDocumentTop({ slug }: ProjectReturnState) {
  const card = document.getElementById(`project-${slug}`)

  if (!card) {
    return null
  }

  return window.scrollY + card.getBoundingClientRect().top
}

export function useProjectScrollRestoration() {
  const privacyReturnScrollY = import.meta.client
    ? getPrivacyReturnScrollY()
    : null
  const projectReturnState =
    import.meta.client && privacyReturnScrollY === null
      ? getProjectReturnState()
      : null
  const isRestoringProjectScroll = ref(
    privacyReturnScrollY !== null || Boolean(projectReturnState)
  )

  function restorePosition(state: ProjectReturnState) {
    const top = calculateProjectReturnScrollTop(
      state,
      getCardDocumentTop(state)
    )

    window.scrollTo({ left: 0, top, behavior: 'auto' })
  }

  onMounted(async () => {
    if (privacyReturnScrollY === null && !projectReturnState) {
      return
    }

    await nextTick()
    requestAnimationFrame(() => {
      if (privacyReturnScrollY !== null) {
        window.scrollTo({
          left: 0,
          top: Math.max(0, privacyReturnScrollY),
          behavior: 'auto'
        })
      } else if (projectReturnState) {
        restorePosition(projectReturnState)
      }

      requestAnimationFrame(() => {
        if (privacyReturnScrollY !== null) {
          window.scrollTo({
            left: 0,
            top: Math.max(0, privacyReturnScrollY),
            behavior: 'auto'
          })
          clearPrivacyReturnPosition()
        } else if (projectReturnState) {
          restorePosition(projectReturnState)
          clearProjectReturnState()
        }

        isRestoringProjectScroll.value = false
      })
    })
  })

  return { isRestoringProjectScroll }
}
