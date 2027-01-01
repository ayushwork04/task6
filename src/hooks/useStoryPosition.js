import { useEffect, useRef, useState } from 'react'

const STOPS = ['top', 'stack', 'fold', 'order']
/** Sections after the pinned story that the header also links to. */
const LATER = ['menu', 'visit']
const HEADER_LINE = 36

/**
 * Tracks which chapter is on screen, slides the rail marker between the four
 * stops, and reports when the pale ribbon is passing underneath the header.
 * `past` is true once the story has scrolled away under the header.
 */
export function useStoryPosition() {
  const [active, setActive] = useState('top')
  const [tone, setTone] = useState('dark')
  const [past, setPast] = useState(false)
  const markerRef = useRef(null)

  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const tops = STOPS.map((id) => {
        const el = document.getElementById(id)
        return el ? el.getBoundingClientRect().top + window.scrollY : 0
      })
      const y = window.scrollY
      let index = 0
      while (index < tops.length - 1 && y >= tops[index + 1] - 2) index += 1
      const next = tops[index + 1]
      const part = next ? (y - tops[index]) / (next - tops[index]) : 0
      const place = Math.min(1, Math.max(0, (index + part) / (STOPS.length - 1)))
      if (markerRef.current) markerRef.current.style.top = `${place * 100}%`

      // A later section counts as current while it fills the upper half.
      const later = LATER.find((id) => {
        const box = document.getElementById(id)?.getBoundingClientRect()
        return box && box.top < window.innerHeight * 0.4 && box.bottom > window.innerHeight * 0.4
      })
      const over = document.querySelector('[data-story-end]')?.getBoundingClientRect().top <= HEADER_LINE * 2
      setPast(over)
      setActive(later ?? (over ? '' : STOPS[part > 0.67 ? index + 1 : index]))

      const ribbon = document.querySelector('[data-ribbon]')?.getBoundingClientRect()
      const floor = document.querySelector('[data-ribbon-floor]')?.getBoundingClientRect()
      const covered = ribbon && floor && ribbon.top < HEADER_LINE && floor.top > HEADER_LINE + 10
      setTone(covered ? 'light' : 'dark')
    }
    const queue = () => {
      frame ||= requestAnimationFrame(read)
    }
    queue()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [])

  return { active, tone, past, markerRef }
}
