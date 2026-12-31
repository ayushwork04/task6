import { useBag } from '../../../hooks/useBag.js'
import ButtonLink from '../../ui/ButtonLink.jsx'
import SplitLine from '../../ui/SplitLine.jsx'

const splashClass = 'absolute bottom-0 left-0 w-full opacity-0'

/** The dunk: splash, colour change and the finished cookie cup. */
export default function DipSection() {
  const { change, open } = useBag()
  const addCup = () => {
    change('cup', 1)
    open()
  }

  return (
    <section
      data-page-id="home"
      data-section-id="home-dip"
      aria-label="Order"
      className="pointer-events-none absolute inset-0"
    >
      <div data-splash-frame="" className="splash-food absolute top-0 z-[26]">
        <div className={splashClass} data-splash="1">
          <img data-editable="home-dip-splash-start-image" src="/images/splash-1.webp" alt="" className="pointer-events-auto w-full" />
        </div>
        <div className={splashClass} data-splash="2">
          <img data-editable="home-dip-splash-crown-image" src="/images/splash-2.webp" alt="" className="pointer-events-auto w-full" />
        </div>
        <div className={splashClass} data-splash="3">
          <img data-editable="home-dip-splash-fall-image" src="/images/splash-3.webp" alt="" className="pointer-events-auto w-full" />
        </div>
      </div>

      <div data-dipped-frame="" className="absolute inset-0 z-[27]">
        <div data-dipped="" className="dipped-food invisible absolute">
          <img
            data-editable="home-dip-finished-cup-image"
            src="/images/cup-dipped.webp"
            alt="Cookie cup dunked in matcha glaze, topped with peach, blueberries and a macaron"
            className="bob pointer-events-auto h-full w-auto max-w-none [--bob-time:6s] [--sway:1.5deg]"
          />
        </div>
      </div>

      {/* Near side of the crown, so the cup really sits inside it. */}
      <div data-splash-frame="" aria-hidden="true" className="splash-food absolute top-0 z-[28]">
        <div className={splashClass} data-splash="1">
          <img data-editable="home-dip-splash-start-front-image" src="/images/splash-1-front.webp" alt="" className="w-full" />
        </div>
        <div className={splashClass} data-splash="2">
          <img data-editable="home-dip-splash-crown-front-image" src="/images/splash-2-front.webp" alt="" className="w-full" />
        </div>
        <div className={splashClass} data-splash="3">
          <img data-editable="home-dip-splash-fall-front-image" src="/images/splash-3-front.webp" alt="" className="w-full" />
        </div>
      </div>

      <div className="absolute top-[14svh] left-6 z-30 md:top-[17.6svh] md:left-[8.9vw]">
        <p
          data-dip-fade="eyebrow"
          data-editable="home-dip-eyebrow"
          className="pointer-events-auto w-max font-accent text-eyebrow italic text-accent"
        >
          Last, the matcha
        </p>
        {/* Tight length budget: about 9 characters per line. */}
        <h2
          data-dip-title=""
          className="font-display text-chapter leading-[1.03] text-text"
        >
          <SplitLine dipped>
            <span data-editable="home-dip-title-line-1">ALL THE</span>
          </SplitLine>{' '}
          <SplitLine dipped>
            <span data-editable="home-dip-title-line-2">WAY IN.</span>
          </SplitLine>
        </h2>
        <p
          data-dip-fade="text"
          data-editable="home-dip-description"
          className="pointer-events-auto mt-2 max-w-[17.5em] text-copy font-medium text-balance text-text"
        >
          Warm matcha, one dunk. Give it a minute to set.
        </p>
      </div>

      <div
        data-dip-fade="cta"
        className="pointer-events-auto absolute bottom-[4svh] left-1/2 z-30 -translate-x-1/2 md:bottom-[5.2svh] md:left-[70.7vw]"
      >
        <ButtonLink look="outline" onClick={addCup}>
          <span data-editable="home-dip-cta-label">Order a cup</span>
        </ButtonLink>
      </div>
    </section>
  )
}
