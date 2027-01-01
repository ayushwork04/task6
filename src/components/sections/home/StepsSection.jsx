import { useRef } from 'react'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import SectionEdge from '../../ui/SectionEdge.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import { buildReveal } from './flowTimeline.js'

const rowClass =
  'grid items-center gap-y-6 pl-14 md:grid-cols-2 md:gap-x-[20vw] md:pl-0'
const pictureClass = 'flex h-56 items-center justify-center md:h-[clamp(18rem,29vw,32rem)]'
const imageClass = 'max-h-full max-w-full object-contain'
const eyebrowClass = 'font-accent text-eyebrow italic text-soft'
const nameClass = 'font-display text-[clamp(2.8rem,5.4vw,6.4rem)] leading-none'
const noteClass = 'mt-4 max-w-[20em] text-copy font-medium text-pretty text-muted'

// The stream swings twice from top to bottom; .pour-tip follows the same sine.
const stream = `M${Array.from({ length: 121 }, (_, i) => `${(50 + 38 * Math.sin((i / 120) * Math.PI * 4)).toFixed(2)} ${(i / 1.2).toFixed(2)}`).join('L')}`

/** How the food is made: a stream of glaze runs down past four steps. */
export default function StepsSection() {
  const root = useRef(null)
  useScrollStage(root, buildReveal)

  return (
    <section
      ref={root}
      data-page-id="home"
      data-section-id="home-steps"
      aria-labelledby="steps-title"
      className="relative overflow-x-clip bg-background pt-24 pb-28 text-text md:pt-[8vw] md:pb-[10vw]"
    >
      <SectionEdge className="fill-background" />
      <div className="px-6 md:px-[8.9vw]">
        <p data-editable="home-steps-eyebrow" className="font-accent text-eyebrow italic text-soft md:text-center">
          How it happens
        </p>
        {/* Tight length budget: about 9 characters per line. */}
        <h2
          id="steps-title"
          data-rise=""
          className="font-display text-chapter leading-[1.03] md:text-center md:[&_.split-line]:mx-auto"
        >
          <SplitLine>
            <span data-editable="home-steps-title-line-1">BEAN TO</span>
          </SplitLine>{' '}
          <SplitLine>
            <span data-editable="home-steps-title-line-2">DUNK.</span>
          </SplitLine>
        </h2>

        <div className="relative mt-14 md:mt-[4vw]">
          <div
            data-pour=""
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-9 md:left-1/2 md:w-[11vw] md:-translate-x-1/2"
          >
            <div className="pour-stream absolute inset-0">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full overflow-visible fill-none">
                <path d={stream} vectorEffect="non-scaling-stroke" strokeLinecap="round" className="stroke-glaze stroke-[10px] md:stroke-[18px]" />
                <path d={stream} vectorEffect="non-scaling-stroke" strokeLinecap="round" className="-translate-x-[3%] stroke-glaze-shine/70 stroke-2 md:stroke-[3px]" />
              </svg>
            </div>
            <span className="pour-tip absolute size-6 -translate-1/2 rounded-full bg-glaze md:size-10" />
          </div>

          <ol className="relative grid gap-y-20 md:gap-y-[5vw]">
          <li className={rowClass}>
            <div data-drift="" className={`${pictureClass}`}>
              <img data-editable="home-steps-crack-image" src="/images/hero-bean.webp" alt="" className={imageClass} />
            </div>
            <div data-card="">
              <p data-editable="home-steps-crack-eyebrow" className={eyebrowClass}>First, the beans</p>
              <h3 data-editable="home-steps-crack-name" className={nameClass}>Crack</h3>
              <p data-editable="home-steps-crack-note" className={`${noteClass}`}>
                We roast small and grind when you order, so the first sip is minutes old.
              </p>
            </div>
          </li>
          <li className={rowClass}>
            <div data-drift="" className={`${pictureClass} md:order-2`}>
              <img data-editable="home-steps-whip-image" src="/images/stack-middle.webp" alt="" className={imageClass} />
            </div>
            <div data-card="" className="md:text-right">
              <p data-editable="home-steps-whip-eyebrow" className={eyebrowClass}>Then, the batter</p>
              <h3 data-editable="home-steps-whip-name" className={nameClass}>Whip</h3>
              <p data-editable="home-steps-whip-note" className={`${noteClass} md:ml-auto`}>
                Egg whites go in last and stay tall. That is the whole secret of the wobble.
              </p>
            </div>
          </li>
          <li className={rowClass}>
            <div data-drift="" className={`${pictureClass}`}>
              <img data-editable="home-steps-shape-image" src="/images/cup-filled.webp" alt="" className={imageClass} />
            </div>
            <div data-card="">
              <p data-editable="home-steps-shape-eyebrow" className={eyebrowClass}>Next, the cookie</p>
              <h3 data-editable="home-steps-shape-name" className={nameClass}>Fold</h3>
              <p data-editable="home-steps-shape-note" className={`${noteClass}`}>
                Straight off the tray, each cookie is bent into a cup while it is still soft.
              </p>
            </div>
          </li>
          <li className={rowClass}>
            <div data-drift="" className={`${pictureClass} md:order-2`}>
              <img data-editable="home-steps-dunk-image" src="/images/cup-dipped.webp" alt="" className={imageClass} />
            </div>
            <div data-card="" className="md:text-right">
              <p data-editable="home-steps-dunk-eyebrow" className={eyebrowClass}>Last, the matcha</p>
              <h3 data-editable="home-steps-dunk-name" className={nameClass}>Dunk</h3>
              <p data-editable="home-steps-dunk-note" className={`${noteClass} md:ml-auto`}>
                Upside down, all the way in, one second. Then we wait for the glaze to set.
              </p>
            </div>
          </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
