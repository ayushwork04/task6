import { useRef } from 'react'
import { useMirror } from '../../../hooks/useMirror.js'

/**
 * One item of the hero carousel. The picture is drawn by the editable original
 * plus a synced copy; each is clipped to one side of the crack so the timeline
 * can snap the food in two. `picture` and `price` are plain JSX.
 */
export default function HeroSlide({ state, picture, price }) {
  const original = useRef(null)
  const copy = useMirror(original)
  const place = {
    active: 'opacity-100',
    before: '-translate-x-1/3 -rotate-45 scale-50 opacity-0',
    after: 'translate-x-1/3 rotate-45 scale-50 opacity-0',
  }[state]

  return (
    <div className="absolute inset-0" inert={state !== 'active'}>
      <div
        className={`absolute inset-0 transition duration-700 ease-[cubic-bezier(.3,1.35,.5,1)] motion-reduce:transition-none ${place}`}
      >
        <div data-hero-half="left" className="absolute inset-0">
          <div ref={original} className="hero-picture hero-crack-left bob">
            {picture}
          </div>
        </div>
        <div data-hero-half="right" className="pointer-events-none absolute inset-0">
          <div ref={copy} aria-hidden="true" className="hero-picture hero-crack-right bob" />
          {price}
        </div>
      </div>
    </div>
  )
}
