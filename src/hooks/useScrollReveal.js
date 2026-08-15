import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'

export default function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: false, // Allow animations to reset
    margin: '-100px',
    ...options
  })

  // Track if element has been seen at least once for reset behavior
  const [hasBeenInView, setHasBeenInView] = useState(false)

  useEffect(() => {
    if (isInView && !hasBeenInView) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHasBeenInView(true)
    }
  }, [isInView, hasBeenInView])

  return {
    ref,
    isInView,
    hasBeenInView,
    // For ScrollReveal-like behavior: animate in when in view, stay animated when out of view
    shouldAnimate: isInView || hasBeenInView
  }
}