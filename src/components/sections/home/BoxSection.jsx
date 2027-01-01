import { useRef } from 'react'
import { useBag } from '../../../hooks/useBag.js'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import ButtonLink from '../../ui/ButtonLink.jsx'
import CircleLabel from '../../ui/CircleLabel.jsx'
import PriceSeal from '../../ui/PriceSeal.jsx'
import SectionEdge from '../../ui/SectionEdge.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import { buildReveal } from './flowTimeline.js'

const looseClass = 'bob absolute max-md:hidden'

/** The take-home box. */
export default function BoxSection() {
  const root = useRef(null)
  const { change, open } = useBag()
  useScrollStage(root, buildReveal)
  const addBox = () => {
    change('box', 1)
    open()
  }

  return (
    <section
      ref={root}
      data-page-id="home"
      data-section-id="home-box"
      aria-labelledby="box-title"
      className="relative overflow-x-clip bg-panel pt-20 pb-24 text-ink md:pt-[6vw] md:pb-[8vw]"
    >
      <SectionEdge className="fill-panel" />
      <div className="relative grid items-center gap-12 px-6 md:grid-cols-[1.15fr_1fr] md:gap-[5vw] md:px-[8.9vw]">
        <div className="relative">
          <div className="rays absolute -inset-[12%] opacity-90" aria-hidden="true" />
          <div data-drift="" className="relative">
            <img
              data-editable="home-box-image"
              src="/images/treat-box.webp"
              alt="Open blue box with a macaron, two cookies and three mochi"
              className="w-full"
            />
          </div>
          <img data-editable="home-box-peach-image" src="/images/peach.webp" alt="" className={`${looseClass} -top-[3%] left-[1%] w-[15%] [--bob-time:5.4s]`} />
          <img data-editable="home-box-leaf-image" src="/images/tealeaf.webp" alt="" className={`${looseClass} -right-[5%] top-[36%] w-[13%] [--bob-time:4.7s]`} />
          <img data-editable="home-box-berry-image" src="/images/berry.webp" alt="" className={`${looseClass} bottom-[3%] left-[5%] w-[9%] [--bob-time:6.1s]`} />
          <PriceSeal
            className="absolute right-[3%] bottom-[-3%] size-[clamp(5.6rem,9vw,10rem)]"
            label={
              <CircleLabel>
                <span data-editable="home-box-seal">packed while you wait</span>
              </CircleLabel>
            }
          >
            {/* Sample price for the demo menu. */}
            <p data-editable="home-box-price">$18</p>
          </PriceSeal>
        </div>

        <div>
          <p data-editable="home-box-eyebrow" className="font-accent text-eyebrow italic text-accent-strong">
            For the walk home
          </p>
          {/* Tight length budget: about 7 characters per line. */}
          <h2
            id="box-title"
            data-rise=""
            className="font-display text-chapter leading-[1.03] [&_.is-accent]:text-accent-strong"
          >
            <SplitLine>
              <span data-editable="home-box-title-line-1">SIX</span>
            </SplitLine>{' '}
            <SplitLine>
              <span data-editable="home-box-title-line-2">TO GO.</span>
            </SplitLine>
          </h2>
          <p data-editable="home-box-description" className="mt-3 max-w-[19em] text-copy font-medium text-pretty">
            One macaron, two cookies, three mochi. Sharing is encouraged, not enforced.
          </p>
          <div className="mt-8">
            <ButtonLink look="ink" onClick={addBox}>
              <span data-editable="home-box-cta-label">Add a box</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
