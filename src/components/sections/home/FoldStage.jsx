import { useRef } from 'react'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import { noise } from '../../../hooks/stageMath.js'
import LiquidSurface from '../../ui/LiquidSurface.jsx'
import DipSection from './DipSection.jsx'
import FoldSection from './FoldSection.jsx'
import { buildFoldStage } from './foldTimeline.js'

const chipColors = ['bg-crumb', 'bg-glaze', 'bg-crumb', 'bg-seed', 'bg-glaze-shine']

/**
 * Pinned chapters two and three share one screen, because the dunk that ends
 * the fold is also what paints the background of the finale.
 */
export default function FoldStage() {
  const track = useRef(null)
  useScrollStage(track, buildFoldStage)

  return (
    <div ref={track} className="relative h-[700svh]">
      <span id="fold" className="absolute top-[48svh]" />
      <span id="order" className="absolute top-[575svh]" />

      <div data-stage="" className="sticky top-0 h-svh overflow-hidden bg-background-deep">
        <div className="absolute inset-0 bg-radial-[70%_80%_at_62%_45%] from-background to-background-deep" />
        <div className="fold-food absolute">
          <div data-rays="" className="absolute top-0 left-0 aspect-square w-[230%] -translate-1/2">
            <div className="rays spin-slow size-full [animation-duration:120s]" />
          </div>
        </div>

        {/* The burst: a glaze-coloured rim with the finale colour inside it. */}
        <div className="burst-glow absolute inset-0 z-[12]">
          <div data-burst-rim="" className="invisible absolute inset-0 bg-glaze-shine" />
          <div data-burst="" className="invisible absolute inset-0 bg-finale-deep">
            <div className="absolute inset-0 bg-radial-[85%_110%_at_88%_40%] from-finale via-finale-mid to-finale-deep" />
          </div>
        </div>

        <FoldSection />
        <LiquidSurface className="pointer-events-none absolute inset-0 z-[25] size-full" />
        <DipSection />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[29]">
          {Array.from({ length: 46 }, (_, i) => (
            <span key={i} data-chip="" className="stage-item">
              <span
                className={`bob block ${chipColors[i % 5]}`}
                style={{
                  width: 3 + noise(i + 5) ** 3 * 15,
                  height: 3 + noise(i + 5) ** 3 * 13,
                  borderRadius: i % 5 === 1 || i % 5 === 4 ? '99px' : '2px',
                  '--bob-time': `${3 + noise(i + 8) * 4}s`,
                }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
