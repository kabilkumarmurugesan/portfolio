import { useEffect, useState } from 'react'

export function useTypingText(phrases: string[], typingDelay = 90, pauseDelay = 1800) {
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex]
    const shouldPause = !isDeleting && displayText === currentPhrase
    const hasClearedText = isDeleting && displayText.length === 0

    if (shouldPause) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseDelay)

      return () => window.clearTimeout(pauseTimer)
    }

    if (hasClearedText) {
      setIsDeleting(false)
      setPhraseIndex((currentIndex) => (currentIndex + 1) % phrases.length)
      return undefined
    }

    const timerId = window.setTimeout(
      () => {
        setDisplayText((currentText) =>
          isDeleting ? currentText.slice(0, -1) : currentPhrase.slice(0, currentText.length + 1),
        )
      },
      isDeleting ? typingDelay / 2 : typingDelay,
    )

    return () => window.clearTimeout(timerId)
  }, [displayText, isDeleting, pauseDelay, phraseIndex, phrases, typingDelay])

  return displayText
}