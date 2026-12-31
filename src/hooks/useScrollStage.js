import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLayoutEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Runs `build(root)` inside a scoped GSAP context and rebuilds it whenever the
 * measurements it was based on go stale: replaced headings, replaced images,
 * late fonts or a resized viewport. `build` must be a stable function.
 */
export function useScrollStage(ref, build) {
  useLayoutEffect(() => {
    const root = ref.current
    let context
    let timer
    let alive = true
    let size = [window.innerWidth, window.innerHeight]

    const make = () => {
      context?.revert()
      context = gsap.context(() => build(root), root)
    }
    const rebuild = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (!alive) return
        make()
        ScrollTrigger.refresh()
      }, 120)
    }
    const onResize = () => {
      const next = [window.innerWidth, window.innerHeight]
      // Ignore the small height changes of a collapsing mobile address bar.
      if (next[0] === size[0] && Math.abs(next[1] - size[1]) < 120) return
      size = next
      rebuild()
    }

    make()
    document.fonts?.ready.then(() => alive && rebuild())
    root.addEventListener('split:change', rebuild)
    root.addEventListener('load', rebuild, true)
    window.addEventListener('resize', onResize)
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    motion.addEventListener('change', rebuild)

    return () => {
      alive = false
      clearTimeout(timer)
      root.removeEventListener('split:change', rebuild)
      root.removeEventListener('load', rebuild, true)
      window.removeEventListener('resize', onResize)
      motion.removeEventListener('change', rebuild)
      context.revert()
    }
  }, [ref, build])
}

/**
 * Ties a timeline to a scroll range. With reduced motion the timeline never
 * plays: the stage cuts straight to the nearest of the given resting `stops`.
 */
export function scrubStage(timeline, trigger, stops) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const settle = ({ progress }) => {
      const time = progress * timeline.duration()
      const stop = stops.findLast((at) => at.from <= time) ?? stops[0]
      timeline.time(stop.show)
    }
    ScrollTrigger.create({ ...trigger, onUpdate: settle, onRefresh: settle })
    return
  }
  ScrollTrigger.create({ ...trigger, animation: timeline, scrub: 0.7 })
}
