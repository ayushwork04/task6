import { useRef } from 'react'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import SectionEdge from '../../ui/SectionEdge.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import { buildReveal } from './flowTimeline.js'

const rowClass = 'flex items-baseline justify-between gap-6 py-4'
const dayClass = 'font-semibold'
const timeClass = 'font-display text-[1.25em] whitespace-nowrap'
const labelClass = 'font-accent text-[1.35em] italic text-soft'
const linkClass = 'underline decoration-2 underline-offset-[0.3em] transition-colors hover:text-accent'

/** Where and when. Address, phone, e-mail and hours are all sample details. */
export default function VisitSection() {
  const root = useRef(null)
  useScrollStage(root, buildReveal)

  return (
    <section
      ref={root}
      id="visit"
      data-page-id="home"
      data-section-id="home-visit"
      aria-labelledby="visit-title"
      className="relative overflow-x-clip bg-background-deep pt-28 pb-28 text-text md:pt-[9vw] md:pb-[10vw]"
    >
      <SectionEdge className="fill-background-deep" />
      <div className="grid gap-16 px-6 md:grid-cols-[1.1fr_1fr] md:gap-[7vw] md:px-[8.9vw]">
        <div>
          <p data-editable="home-visit-eyebrow" className="font-accent text-eyebrow italic text-soft">
            Find the corner table
          </p>
          {/* Tight length budget: about 8 characters per line. */}
          <h2 id="visit-title" data-rise="" className="font-display text-chapter leading-[1.03]">
            <SplitLine>
              <span data-editable="home-visit-title-line-1">COME</span>
            </SplitLine>{' '}
            <SplitLine>
              <span data-editable="home-visit-title-line-2">HUNGRY.</span>
            </SplitLine>
          </h2>

          <div className="mt-8 grid gap-8 text-copy font-medium sm:grid-cols-2">
            <div>
              <h3 data-editable="home-visit-address-label" className={labelClass}>Address</h3>
              <address className="mt-1 not-italic">
                <span data-editable="home-visit-address-street" className="block">14 Larder Lane</span>
                <span data-editable="home-visit-address-area" className="block">Old Market</span>
              </address>
            </div>
            <div>
              <h3 data-editable="home-visit-contact-label" className={labelClass}>Say hello</h3>
              <p className="mt-1">
                <a href="tel:+12125550142" className={linkClass}>
                  <span data-editable="home-visit-phone">(212) 555-0142</span>
                </a>
              </p>
              <p className="mt-1">
                <a href="mailto:hello@wobble.example" className={linkClass}>
                  <span data-editable="home-visit-email">hello@wobble.example</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="relative self-end">
          <div data-drift="" className="relative z-10 mx-auto -mb-[13%] w-[72%]">
            <img
              data-editable="home-visit-image"
              src="/images/menu-latte.webp"
              alt="Flat white waiting in a blue cup"
              className="w-full"
            />
          </div>
          <div data-card="" className="rounded-[2.2rem] bg-accent px-7 pt-[17%] pb-8 text-copy text-ink md:px-10">
            <h3 data-editable="home-visit-hours-title" className="font-display text-[clamp(1.9rem,2.8vw,3.2rem)] leading-none">
              Opening hours
            </h3>
            <dl className="mt-3 divide-y-2 divide-ink/15">
              <div className={rowClass}>
                <dt data-editable="home-visit-weekday-label" className={dayClass}>Monday to Friday</dt>
                <dd data-editable="home-visit-weekday-hours" className={timeClass}>7 to 4</dd>
              </div>
              <div className={rowClass}>
                <dt data-editable="home-visit-saturday-label" className={dayClass}>Saturday</dt>
                <dd data-editable="home-visit-saturday-hours" className={timeClass}>8 to 5</dd>
              </div>
              <div className={rowClass}>
                <dt data-editable="home-visit-sunday-label" className={dayClass}>Sunday</dt>
                <dd data-editable="home-visit-sunday-hours" className={timeClass}>9 to 3</dd>
              </div>
            </dl>
            <p data-editable="home-visit-hours-note" className="mt-4 text-[0.9em] font-medium">
              Last pancakes go on thirty minutes before we close.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
