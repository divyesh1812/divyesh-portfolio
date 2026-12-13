import { useEffect, useState } from 'react'
import { personalInfo } from '../data/portfolioData'

/**
 * Brief entrance curtain displaying the portfolio monogram on initial load.
 */
export default function Loader() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const timer = window.setTimeout(
      () => setDone(true),
      prefersReducedMotion ? 50 : 520
    )
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div
      className={`page-loader ${done ? 'is-done' : ''}`}
      aria-hidden={done}
    >
      <div className="loader-inner">
        <div className="loader-monogram">{personalInfo.monogram}</div>
        <div className="loader-bar">
          <span />
        </div>
      </div>
    </div>
  )
}
