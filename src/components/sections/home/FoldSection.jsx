import { useRef } from 'react'
import { useMirror } from '../../../hooks/useMirror.js'
import CurlingSheet from '../../ui/CurlingSheet.jsx'
import SplitLine from '../../ui/SplitLine.jsx'

const stageClass = 'fold-step absolute top-0 left-0 w-full opacity-0'
const itemClass = 'fold-item stage-item'
const decorClass = 'fold-decor stage-item'

/** Everything that falls, the cookie that catches it, and the filled cup. */
export default function FoldSection() {
  const flat = useRef(null)
  const flatFront = useMirror(flat)
  const lifted = useRef(null)
  const liftedFront = useMirror(lifted)

  return (
    <section
      data-page-id="home"
      data-section-id="home-fold"
      aria-label="The fold"
      className="pointer-events-none absolute inset-0"
    >
      {/* Quiet pieces floating in the background. */}
      <div aria-hidden="true" className="absolute inset-0 z-10">
        <div className={decorClass} data-decor="bean">
          <img data-editable="home-fold-decor-bean-image" src="/images/bean.webp" alt="" className="bob pointer-events-auto w-[clamp(1.1rem,1.7vw,1.9rem)] [--bob-time:5.3s]" />
        </div>
        <div className={decorClass} data-decor="bean-two">
          <img data-editable="home-fold-decor-bean-two-image" src="/images/bean.webp" alt="" className="bob pointer-events-auto w-[clamp(1rem,1.5vw,1.7rem)] [--bob-time:6.1s]" />
        </div>
        <div className={decorClass} data-decor="leaf">
          <img data-editable="home-fold-decor-leaf-image" src="/images/tealeaf.webp" alt="" className="bob pointer-events-auto w-[clamp(2rem,4vw,4.2rem)] [--bob-time:4.8s]" />
        </div>
        <div className={decorClass} data-decor="drop">
          <img data-editable="home-fold-decor-drop-image" src="/images/drop.webp" alt="" className="bob pointer-events-auto w-[clamp(1.1rem,1.9vw,2rem)] [--bob-time:5.7s]" />
        </div>
        <div className={decorClass} data-decor="macaron">
          <img data-editable="home-fold-decor-macaron-image" src="/images/macaron.webp" alt="" className="bob pointer-events-auto w-[clamp(2rem,4.4vw,4.6rem)] [--bob-time:5.1s]" />
        </div>
        <div className={decorClass} data-decor="almond">
          <img data-editable="home-fold-decor-almond-image" src="/images/almond.webp" alt="" className="bob pointer-events-auto w-[clamp(1.2rem,2vw,2.2rem)] [--bob-time:6.4s]" />
        </div>
        <div className={decorClass} data-decor="cinnamon">
          <img data-editable="home-fold-decor-cinnamon-image" src="/images/cinnamon.webp" alt="" className="bob pointer-events-auto w-[clamp(3rem,6.6vw,7rem)] [--bob-time:5.9s]" />
        </div>
      </div>

      {/* The cookie bends through six shapes. Later shapes add a front wall. */}
      <div data-cup="" className="fold-food absolute z-20">
        <CurlingSheet sourceRef={flat} />
        <div data-disc="" className="absolute inset-0 origin-top-left">
          <div ref={flat} className={stageClass} data-step="1">
            <img data-editable="home-fold-cup-flat-image" src="/images/cup-1.webp" alt="Flat chocolate chip cookie, still warm" className="pointer-events-auto w-full" />
          </div>
          <div ref={lifted} className={stageClass} data-step="2">
            <img data-editable="home-fold-cup-lift-image" src="/images/cup-2.webp" alt="" className="pointer-events-auto w-full" />
          </div>
          <div className={stageClass} data-step="3">
            <img data-editable="home-fold-cup-bowl-image" src="/images/cup-3.webp" alt="" className="pointer-events-auto w-full" />
          </div>
          <div className={stageClass} data-step="4">
            <img data-editable="home-fold-cup-short-image" src="/images/cup-4.webp" alt="" className="pointer-events-auto w-full" />
          </div>
          <div className={stageClass} data-step="5">
            <img data-editable="home-fold-cup-tall-image" src="/images/cup-5.webp" alt="" className="pointer-events-auto w-full" />
          </div>
          <div className={stageClass} data-step="6">
            <img data-editable="home-fold-cup-final-image" src="/images/cup-6.webp" alt="" className="pointer-events-auto w-full" />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 z-[21]">
        {/* One contact shadow per falling piece, in landing order. */}
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} aria-hidden="true" data-shadow="" className="stage-item contact-shadow" />
        ))}
        <div className={itemClass} data-item="mochi-milk">
          <img data-editable="home-fold-mochi-milk-image" src="/images/mochi-milk.webp" alt="Milk mochi" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="mochi-pink">
          <img data-editable="home-fold-mochi-pink-image" src="/images/mochi-pink.webp" alt="Hibiscus mochi" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="mochi-matcha">
          <img data-editable="home-fold-mochi-matcha-image" src="/images/mochi-matcha.webp" alt="Matcha mochi" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="dragonfruit">
          <img data-editable="home-fold-dragonfruit-image" src="/images/dragonfruit.webp" alt="Dragon fruit slice" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="peach">
          <img data-editable="home-fold-peach-image" src="/images/peach.webp" alt="Peach slice" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="macaron">
          <img data-editable="home-fold-macaron-image" src="/images/macaron.webp" alt="Mini hibiscus macaron" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="cookie">
          <img data-editable="home-fold-cookie-image" src="/images/hero-cookie.webp" alt="Mini matcha cookie" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="star">
          <img data-editable="home-fold-star-image" src="/images/staranise.webp" alt="Star anise" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="almond">
          <img data-editable="home-fold-almond-image" src="/images/almond.webp" alt="Roasted almond" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="berry-one">
          <img data-editable="home-fold-berry-one-image" src="/images/berry.webp" alt="Blueberry" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="peach-two">
          <img data-editable="home-fold-peach-two-image" src="/images/peach.webp" alt="" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="berry-two">
          <div className="relative aspect-square">
            <img data-editable="home-fold-berry-two-image" src="/images/berry.webp" alt="" className="pointer-events-auto absolute top-0 left-[16%] w-[54%]" />
            <img data-editable="home-fold-berry-two-left-image" src="/images/berry.webp" alt="" className="pointer-events-auto absolute top-[46%] left-0 w-[54%] rotate-[70deg]" />
            <img data-editable="home-fold-berry-two-right-image" src="/images/berry.webp" alt="" className="pointer-events-auto absolute top-[30%] left-[47%] w-[53%] rotate-[-50deg]" />
          </div>
        </div>
        <div className={itemClass} data-item="leaf">
          <img data-editable="home-fold-leaf-image" src="/images/tealeaf.webp" alt="Fresh tea leaf" className="pointer-events-auto w-full" />
        </div>
        <div className={itemClass} data-item="berry-three">
          <img data-editable="home-fold-berry-three-image" src="/images/berry.webp" alt="" className="pointer-events-auto w-full" />
        </div>
      </div>

      {/* Front half of the cookie, cutting across the pile just before the fold. */}
      <div data-flap="" aria-hidden="true" className="fold-food fold-flap invisible absolute z-[22]">
        <div ref={flatFront} className={stageClass} data-front="1" />
        <div ref={liftedFront} className={stageClass} data-front="2" />
        <span className="fold-crease absolute" />
      </div>

      <div data-cup-front="" className="fold-food absolute z-[22]">
        <div className={stageClass} data-front="3">
          <img data-editable="home-fold-cup-bowl-front-image" src="/images/cup-3-front.webp" alt="" className="pointer-events-auto w-full" />
        </div>
        <div className={stageClass} data-front="4">
          <img data-editable="home-fold-cup-short-front-image" src="/images/cup-4-front.webp" alt="" className="pointer-events-auto w-full" />
        </div>
        <div className={stageClass} data-front="5">
          <img data-editable="home-fold-cup-tall-front-image" src="/images/cup-5-front.webp" alt="" className="pointer-events-auto w-full" />
        </div>
        <div className={stageClass} data-front="6">
          <img data-editable="home-fold-cup-final-front-image" src="/images/cup-6-front.webp" alt="" className="pointer-events-auto w-full" />
        </div>
      </div>

      <div data-filled-frame="" className="absolute inset-0 z-[23]">
        <div className="fold-food absolute">
          <div data-filled="" className="absolute top-0 left-0 w-[56.76%] opacity-0">
            <img data-editable="home-fold-filled-cup-image" src="/images/cup-filled.webp" alt="Cookie cup packed with mochi, peach and blueberries" className="pointer-events-auto w-full" />
          </div>
        </div>
      </div>

      {/* Out-of-focus foreground. */}
      <div aria-hidden="true" className="absolute inset-0 z-[24] blur-[5px]">
        <div className={decorClass} data-near="peach">
          <img data-editable="home-fold-near-peach-image" src="/images/peach.webp" alt="" className="bob pointer-events-auto w-[clamp(6rem,17vw,17rem)] [--bob-time:7s]" />
        </div>
        <div className={decorClass} data-near="berry">
          <img data-editable="home-fold-near-berry-image" src="/images/berry.webp" alt="" className="bob pointer-events-auto w-[clamp(5rem,12vw,12rem)] [--bob-time:6.2s]" />
        </div>
        <div className={decorClass} data-near="macaron">
          <img data-editable="home-fold-near-macaron-image" src="/images/macaron.webp" alt="" className="bob pointer-events-auto w-[clamp(7rem,21vw,21rem)] [--bob-time:6.8s]" />
        </div>
        <div className={decorClass} data-near="dragonfruit">
          <img data-editable="home-fold-near-dragonfruit-image" src="/images/dragonfruit.webp" alt="" className="bob pointer-events-auto w-[clamp(5rem,12vw,12rem)] [--bob-time:7.4s]" />
        </div>
      </div>

      <div className="absolute top-[14svh] left-6 z-30 md:top-[13.5svh] md:left-[8.9vw]">
        <p
          data-fold-fade="eyebrow"
          data-editable="home-fold-eyebrow"
          className="pointer-events-auto w-max font-accent text-eyebrow text-soft italic"
        >
          Then, the cookie
        </p>
        {/* Tight length budget: about 9 characters per line. */}
        <h2
          data-fold-title=""
          className="mt-px font-display text-chapter text-text"
        >
          <SplitLine drips>
            <span data-editable="home-fold-title-line-1">CATCH</span>
          </SplitLine>{' '}
          <SplitLine drips>
            <span data-editable="home-fold-title-line-2">&amp; FOLD.</span>
          </SplitLine>
        </h2>
        <p
          data-fold-fade="text"
          data-editable="home-fold-description"
          className="pointer-events-auto mt-2 max-w-[20em] text-copy font-medium text-balance text-text"
        >
          Warm off the tray, shaped into a cup around whatever lands.
        </p>
      </div>
    </section>
  )
}
