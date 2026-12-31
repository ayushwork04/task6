import { useRef, useState } from 'react'
import { useMirror } from '../../../hooks/useMirror.js'
import ButtonLink from '../../ui/ButtonLink.jsx'
import CircleLabel from '../../ui/CircleLabel.jsx'
import PriceSeal from '../../ui/PriceSeal.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import HeroSlide from './HeroSlide.jsx'

const SLIDES = 3
const arrowClass =
  'pointer-events-auto absolute z-40 grid size-11 cursor-pointer place-items-center rounded-full transition hover:bg-text/15 disabled:cursor-default disabled:opacity-30'
const sealClass =
  'absolute top-[14%] right-[-1%] size-[clamp(4.6rem,7.1vw,8.5rem)]'
const captionClass =
  'absolute top-[69svh] right-[3.4vw] text-right text-ink max-md:top-[93.5svh] max-md:right-6 max-md:flex max-md:items-baseline max-md:gap-3 max-md:[[hidden]]:hidden'

function Drop() {
  return (
    <svg viewBox="0 0 12 18" aria-hidden="true" className="mx-[0.72em] h-[0.5em] w-[0.36em] shrink-0 fill-accent-strong">
      <path d="M6 0c1 5 6 7 6 12a6 6 0 0 1-12 0C0 7 5 5 6 0z" />
    </svg>
  )
}

export default function HeroSection() {
  const [slide, setSlide] = useState(0)
  const ribbonText = useRef(null)
  const ribbonCopy = useMirror(ribbonText)
  const stateOf = (index) => (index === slide ? 'active' : index < slide ? 'before' : 'after')

  return (
    <section
      data-page-id="home"
      data-section-id="home-hero"
      aria-label="Welcome"
      className="pointer-events-none absolute inset-0"
    >
      <div className="absolute top-[17svh] left-6 z-30 md:top-[18.7svh] md:left-[8.9vw]">
        <p
          data-hero-fade=""
          data-editable="home-hero-eyebrow"
          className="pointer-events-auto w-max font-accent text-eyebrow text-soft italic"
        >
          Pancake or cookie? Both.
        </p>
        {/* Tight length budget: about 11 characters per line. */}
        <h1
          data-hero-title=""
          className="mt-[0.2rem] font-display text-hero text-text"
        >
          <SplitLine>
            <span data-editable="home-hero-title-line-1">SLOW</span>
          </SplitLine>{' '}
          <SplitLine>
            <span data-editable="home-hero-title-line-2">MORNING,</span>
          </SplitLine>{' '}
          <SplitLine>
            <span data-editable="home-hero-title-line-3">BIG STACK.</span>
          </SplitLine>
        </h1>
        <p
          data-hero-fade=""
          data-editable="home-hero-description"
          className="pointer-events-auto mt-2.5 max-w-[17.5em] text-copy font-medium text-balance text-text"
        >
          Beans cracked at seven, batter whipped as you ask.
        </p>
        <div data-hero-fade="" className="pointer-events-auto mt-5 w-max">
          <ButtonLink href="#stack">
            <span data-editable="home-hero-cta-label">Start stacking</span>
          </ButtonLink>
        </div>
      </div>

      <div role="group" aria-roledescription="carousel" aria-label="Counter favourites">
        <div className="hero-food pointer-events-none absolute z-[21]">
          <HeroSlide
            state={stateOf(0)}
            picture={
              <img
                data-editable="home-hero-bean-image"
                src="/images/hero-bean.webp"
                alt="Giant glossy roasted coffee bean"
                className="pointer-events-auto"
              />
            }
            price={
              <PriceSeal
                className={sealClass}
                label={
                  <CircleLabel>
                    <span data-editable="home-hero-bean-seal">cracked to order</span>
                  </CircleLabel>
                }
              >
                {/* Sample price for the demo menu. */}
                <p data-editable="home-hero-bean-price">
                  $4
                </p>
              </PriceSeal>
            }
          />
          <HeroSlide
            state={stateOf(1)}
            picture={
              <img
                data-editable="home-hero-macaron-image"
                src="/images/hero-macaron.webp"
                alt="Hibiscus pink macaron with vanilla filling"
                className="pointer-events-auto"
              />
            }
            price={
              <PriceSeal
                className={sealClass}
                label={
                  <CircleLabel>
                    <span data-editable="home-hero-macaron-seal">rested overnight</span>
                  </CircleLabel>
                }
              >
                {/* Sample price for the demo menu. */}
                <p data-editable="home-hero-macaron-price">
                  $3
                </p>
              </PriceSeal>
            }
          />
          <HeroSlide
            state={stateOf(2)}
            picture={
              <img
                data-editable="home-hero-cookie-image"
                src="/images/hero-cookie.webp"
                alt="Matcha cookie studded with white chocolate"
                className="pointer-events-auto"
              />
            }
            price={
              <PriceSeal
                className={sealClass}
                label={
                  <CircleLabel>
                    <span data-editable="home-hero-cookie-seal">baked every hour</span>
                  </CircleLabel>
                }
              >
                {/* Sample price for the demo menu. */}
                <p data-editable="home-hero-cookie-price">
                  $5
                </p>
              </PriceSeal>
            }
          />
        </div>

        <div data-hero-fade="early" className="absolute inset-0 z-30" aria-live="polite">
          <div hidden={slide !== 0} className={captionClass}>
            <p data-editable="home-hero-bean-name" className="font-display text-[clamp(1.25rem,1.94vw,2.3rem)] leading-tight">House roast</p>
            <p data-editable="home-hero-bean-note" className="font-accent text-[clamp(1.1rem,1.58vw,1.9rem)] leading-tight italic">cracked to order</p>
          </div>
          <div hidden={slide !== 1} className={captionClass}>
            <p data-editable="home-hero-macaron-name" className="font-display text-[clamp(1.25rem,1.94vw,2.3rem)] leading-tight">Hibiscus macaron</p>
            <p data-editable="home-hero-macaron-note" className="font-accent text-[clamp(1.1rem,1.58vw,1.9rem)] leading-tight italic">rested overnight</p>
          </div>
          <div hidden={slide !== 2} className={captionClass}>
            <p data-editable="home-hero-cookie-name" className="font-display text-[clamp(1.25rem,1.94vw,2.3rem)] leading-tight">Matcha cookie</p>
            <p data-editable="home-hero-cookie-note" className="font-accent text-[clamp(1.1rem,1.58vw,1.9rem)] leading-tight italic">soft in the middle</p>
          </div>
        </div>

        <div data-hero-fade="early" className="absolute inset-0 z-30">
          <button
            type="button"
            aria-label="Previous favourite"
            disabled={slide === 0}
            onClick={() => setSlide((n) => Math.max(0, n - 1))}
            className={`${arrowClass} top-[66svh] left-3 text-text md:top-1/2 md:left-[4.6vw] md:-translate-y-1/2`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2">
              <path d="M21 12H4m7-7-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next favourite"
            disabled={slide === SLIDES - 1}
            onClick={() => setSlide((n) => Math.min(SLIDES - 1, n + 1))}
            className={`${arrowClass} top-[66svh] right-3 text-ink md:top-1/2 md:right-[2.6vw] md:-translate-y-1/2`}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 fill-none stroke-current stroke-2">
              <path d="M3 12h17m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div
        data-marquee=""
        className="absolute inset-x-0 top-[87.6svh] z-10 overflow-hidden font-display text-ribbon leading-[1.4] whitespace-nowrap text-ink md:top-[87svh]"
      >
        <div className="marquee-track">
          <div ref={ribbonText} className="pointer-events-auto flex items-center">
            <span data-editable="home-hero-ribbon-1">Whipped egg whites</span>
            <Drop />
            <span data-editable="home-hero-ribbon-2">Yuzu curd</span>
            <Drop />
            <span data-editable="home-hero-ribbon-3">Wild blueberries</span>
            <Drop />
            <span data-editable="home-hero-ribbon-4">Ube cream</span>
            <Drop />
            <span data-editable="home-hero-ribbon-5">Ripe peach</span>
            <Drop />
            <span data-editable="home-hero-ribbon-6">Brown butter</span>
            <Drop />
          </div>
          <div ref={ribbonCopy} aria-hidden="true" className="flex items-center" />
        </div>
      </div>
    </section>
  )
}
