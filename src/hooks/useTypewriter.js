import { useEffect, useState } from 'react'

export default function useTypewriter(words, config = {}) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  const {
    typingSpeed = 90,
    pauseSpeed = 1600,
    deleteSpeed = 55,
  } = config

  useEffect(() => {
    if (!Array.isArray(words) || words.length === 0) return undefined

    const currentWord = words[wordIndex]
    let timeout

    if (!deleting && text.length < currentWord.length) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), typingSpeed)
    } else if (!deleting && text.length === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), pauseSpeed)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), deleteSpeed)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((index) => (index + 1) % words.length)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typingSpeed, pauseSpeed, deleteSpeed])

  return text
}
