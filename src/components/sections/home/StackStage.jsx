import { useRef } from 'react'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import { noise } from '../../../hooks/stageMath.js'
import HeroSection from './HeroSection.jsx'
import StackSection from './StackSection.jsx'
import { buildStackStage } from './stackTimeline.js'

const crumbColors = ['bg-crumb', 'bg-seed', 'bg-glaze', 'bg-accent']
/** Uneven strands that read as one loaded brush once displaced. */
const bristles = Array.from({ length: 9 }, (_, i) => ({
  y: (i - 4) * 7.5,
  width: 7 + noise(i + 2) * 8,
  dash: `${(0.62 + noise(i * 3 + 1) * 0.38).toFixed(2)} 1.4`,
}))

/**
 * Pinned chapter one: the hero snaps open, the stack bursts out and separates.
 * The stage is a little taller than the screen so the ribbon keeps going when
 * the pin releases and drips over the next chapter.
 */
export default function StackStage() {
  const track = useRef(null)
  useScrollStage(track, buildStackStage)

  return (
    <div ref={track} className="relative z-10 h-[430svh]">
      <span id="top" className="absolute top-0" />
      <span id="stack" className="absolute top-[222svh]" />

      <div data-stage="" className="sticky top-0 h-[114svh]">
        <div className="absolute inset-0 overflow-hidden bg-background">
          <svg aria-hidden="true" className="absolute inset-0 size-full">
            <defs>
              <pattern id="scales" width="96" height="48" patternUnits="userSpaceOnUse">
                <g className="fill-none stroke-pattern" strokeWidth="1.5">
                  <circle cx="48" cy="48" r="46" />
                  <circle cx="48" cy="48" r="32" />
                  <circle cx="48" cy="48" r="18" />
                  <circle cx="0" cy="24" r="46" />
                  <circle cx="96" cy="24" r="46" />
                </g>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#scales)" />
          </svg>
          <div className="absolute inset-0 bg-linear-to-r from-background-deep/70 via-transparent to-transparent" />

          <svg
            aria-hidden="true"
            data-panel=""
            viewBox="0 0 300 800"
            preserveAspectRatio="none"
            className="absolute top-0 right-0 h-full w-[27vw] max-md:top-[43svh] max-md:h-[60svh] max-md:w-[62vw] max-md:rounded-tl-[60vw]"
          >
            <defs>
              <linearGradient id="panel-shade" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0.3" stopColor="var(--color-panel)" />
                <stop offset="1" stopColor="var(--color-panel-shade)" />
              </linearGradient>
            </defs>
            <path d="M10 0C70 130 30 210 18 300S70 470 30 580-10 720 8 800H300V0Z" className="fill-panel-edge" />
            <path d="M20 0C80 130 40 210 28 300S80 470 40 580 0 720 18 800H300V0Z" fill="url(#panel-shade)" />
          </svg>

          <div data-ribbon="" className="absolute inset-x-0 top-0 z-[5] h-[130svh]">
            <svg data-ribbon-shape="" aria-hidden="true" className="absolute inset-x-0 -top-10 h-full w-full overflow-visible">
              <defs>
                <pattern id="surface-scales" width="96" height="48" patternUnits="userSpaceOnUse">
                  <g className="fill-none stroke-surface-line" strokeWidth="1.5">
                    <circle cx="48" cy="48" r="46" />
                    <circle cx="48" cy="48" r="32" />
                    <circle cx="0" cy="24" r="46" />
                    <circle cx="96" cy="24" r="46" />
                  </g>
                </pattern>
              </defs>
              <path className="fill-surface" />
              <path fill="url(#surface-scales)" />
            </svg>
          </div>

          {/* Fruit-red brush sweep: back half behind the stack, front half over it. */}
          <svg data-swash="back" aria-hidden="true" viewBox="-300 -120 600 240" className="stack-food absolute z-[15] w-[calc(var(--food)*1.7)] overflow-visible">
            <defs>
              <filter id="bristles" x="-20%" y="-40%" width="140%" height="180%">
                <feTurbulence type="fractalNoise" baseFrequency="0.011 0.075" numOctaves="3" seed="8" />
                <feDisplacementMap in="SourceGraphic" scale="46" xChannelSelector="R" yChannelSelector="G" />
              </filter>
            </defs>
            <g className="fill-none stroke-swash" filter="url(#bristles)">
              {bristles.map(({ y, width, dash }, i) => (
                <path key={y} d={`M-250 ${y}A250 ${64 + i * 2} 0 0 1 250 ${y - 22}`} pathLength="1" strokeDasharray={dash} strokeWidth={width} opacity={0.75} />
              ))}
            </g>
          </svg>
          <svg data-swash="front" aria-hidden="true" viewBox="-300 -120 600 240" className="stack-food absolute mt-[5svh] z-[25] w-[calc(var(--food)*1.7)] overflow-visible">
            <g className="fill-none stroke-swash" filter="url(#bristles)">
              {bristles.map(({ y, width, dash }, i) => (
                <path key={y} d={`M250 ${y - 22}A250 ${70 + i * 3} 0 0 1 -250 ${y}`} pathLength="1" strokeDasharray={dash} strokeWidth={width * 1.5} opacity={0.94 - (i % 3) * 0.12} />
              ))}
            </g>
          </svg>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[22]">
            {Array.from({ length: 56 }, (_, i) => (
              <span
                key={i}
                data-crumb=""
                className={`stage-item block ${crumbColors[i % 4]}`}
                style={{
                  width: 3 + noise(i) * 5,
                  height: 3 + noise(i + 90) * 8,
                  borderRadius: noise(i + 7) > 0.5 ? '99px' : '2px',
                }}
              />
            ))}
          </div>

          <HeroSection />
          <StackSection />
        </div>

        <svg data-drips="" aria-hidden="true" className="absolute inset-x-0 top-full -mt-px h-[13svh] w-full overflow-visible">
          <path className="fill-surface" />
        </svg>
        <span data-ribbon-floor="" className="absolute bottom-0" />
      </div>
    </div>
  )
}
