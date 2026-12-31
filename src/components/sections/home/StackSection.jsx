import ButtonLink from '../../ui/ButtonLink.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import Medallion from './Medallion.jsx'

const layerClass = 'stack-layer absolute top-0 left-0 w-full'
const bitClass = 'stack-bit stage-item'

/** The exploded pancake. Layers are listed bottom first so upper ones overlap. */
export default function StackSection() {
  return (
    <section
      data-page-id="home"
      data-section-id="home-stack"
      aria-label="The stack"
      className="pointer-events-none absolute inset-0"
    >
      <div data-stack="" className="stack-food invisible absolute z-20">
        <div data-stack-tilt="" className="absolute inset-0 origin-top-left">
          <div className={layerClass} data-layer="base">
            <img data-editable="home-stack-base-image" src="/images/stack-base.webp" alt="Soufflé pancake under dripping matcha glaze" className="bob pointer-events-auto w-full [--bob-time:6.1s]" />
          </div>
          <div className={layerClass} data-layer="peach">
            <img data-editable="home-stack-peach-image" src="/images/stack-peach.webp" alt="Fanned ripe peach slices" className="bob pointer-events-auto w-full [--bob-time:5.4s] [--sway:-1.5deg]" />
          </div>
          <div className={layerClass} data-layer="middle">
            <img data-editable="home-stack-middle-image" src="/images/stack-middle.webp" alt="Golden soufflé pancake" className="bob pointer-events-auto w-full [--bob-time:5.8s]" />
          </div>
          <div className={layerClass} data-layer="curd">
            <img data-editable="home-stack-curd-image" src="/images/stack-curd.webp" alt="Glossy yuzu curd" className="bob pointer-events-auto w-full [--bob-time:5.8s]" />
          </div>
          <div className={layerClass} data-layer="berries">
            <img data-editable="home-stack-berries-image" src="/images/stack-berries.webp" alt="A bed of wild blueberries" className="bob pointer-events-auto w-full [--bob-time:5s] [--sway:-1.5deg]" />
          </div>
          <div className={layerClass} data-layer="cream">
            <img data-editable="home-stack-cream-image" src="/images/stack-cream.webp" alt="Piped lilac ube cream" className="bob pointer-events-auto w-full [--bob-time:5.6s] [--sway:1.5deg]" />
          </div>
          <div className={layerClass} data-layer="top">
            <img data-editable="home-stack-top-image" src="/images/stack-top.webp" alt="Soufflé pancake with butter and brown-sugar syrup" className="bob pointer-events-auto w-full [--bob-time:6.4s] [--sway:-2deg]" />
          </div>
        </div>
      </div>

      {/* Small pieces thrown out when the food snaps open. */}
      <div aria-hidden="true" className="absolute inset-0 z-20">
        <div className={bitClass} data-bit="peach">
          <img data-editable="home-stack-bit-peach-image" src="/images/peach.webp" alt="" className="bob pointer-events-auto w-[clamp(2rem,3.6vw,3.6rem)]" />
        </div>
        <div className={bitClass} data-bit="berry-one">
          <img data-editable="home-stack-bit-berry-one-image" src="/images/berry.webp" alt="" className="bob pointer-events-auto w-[clamp(1.4rem,2.4vw,2.4rem)] [--bob-time:4.4s]" />
        </div>
        <div className={bitClass} data-bit="bean">
          <img data-editable="home-stack-bit-bean-image" src="/images/bean.webp" alt="" className="bob pointer-events-auto w-[clamp(1.4rem,2.3vw,2.4rem)] [--bob-time:5.7s]" />
        </div>
        <div className={bitClass} data-bit="leaf">
          <img data-editable="home-stack-bit-leaf-image" src="/images/tealeaf.webp" alt="" className="bob pointer-events-auto w-[clamp(2rem,4vw,4rem)] [--bob-time:4.9s]" />
        </div>
        <div className={bitClass} data-bit="star">
          <img data-editable="home-stack-bit-star-image" src="/images/staranise.webp" alt="" className="bob pointer-events-auto w-[clamp(2rem,3.6vw,3.6rem)] [--bob-time:6s]" />
        </div>
        <div className={bitClass} data-bit="almond">
          <img data-editable="home-stack-bit-almond-image" src="/images/almond.webp" alt="" className="bob pointer-events-auto w-[clamp(1.4rem,2.2vw,2.2rem)] [--bob-time:5.2s]" />
        </div>
        <div className={bitClass} data-bit="drop">
          <img data-editable="home-stack-bit-drop-image" src="/images/drop.webp" alt="" className="bob pointer-events-auto w-[clamp(1.1rem,1.7vw,1.8rem)] [--bob-time:4.6s]" />
        </div>
        <div className={bitClass} data-bit="berry-two">
          <img data-editable="home-stack-bit-berry-two-image" src="/images/berry.webp" alt="" className="bob pointer-events-auto w-[clamp(1.4rem,2.7vw,2.7rem)] [--bob-time:5.9s]" />
        </div>
      </div>

      <Medallion>
        <img
          data-editable="home-stack-medallion-image"
          src="/images/staranise.webp"
          alt=""
          className="bob pointer-events-auto w-full [--bob-time:4s] [--sway:14deg]"
        />
      </Medallion>

      <div
        data-stack-copy=""
        className="absolute top-[13svh] left-6 z-30 md:top-[36.1svh] md:left-[8.9vw]"
      >
        <p
          data-stack-fade="eyebrow"
          data-editable="home-stack-eyebrow"
          className="pointer-events-auto w-max font-accent text-eyebrow text-soft italic"
        >
          First, the soufflé
        </p>
        {/* Tight length budget: about 9 characters per line. */}
        <h2
          data-stack-title=""
          className="mt-1 font-display text-chapter text-text"
        >
          <SplitLine inverse>
            <span data-editable="home-stack-title-line-1">LET IT</span>
          </SplitLine>{' '}
          <SplitLine inverse>
            <span data-editable="home-stack-title-line-2">RISE.</span>
          </SplitLine>
        </h2>
        <p
          data-stack-fade="text"
          data-editable="home-stack-description"
          className="pointer-events-auto mt-3 max-w-[17.5em] text-copy font-medium text-balance text-text md:text-ink"
        >
          Cream, berries and curd, let go one layer at a time.
        </p>
        <div data-stack-fade="cta" className="pointer-events-auto mt-5 w-max">
          <ButtonLink href="#fold" look="dark">
            <span data-editable="home-stack-cta-label">Catch the pieces</span>
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
