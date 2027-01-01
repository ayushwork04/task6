import { useRef } from 'react'
import { useBag } from '../../../hooks/useBag.js'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import MenuCard from '../../ui/MenuCard.jsx'
import SectionEdge from '../../ui/SectionEdge.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import { buildReveal } from './flowTimeline.js'

const nameClass = 'font-display text-[clamp(1.7rem,2.3vw,2.6rem)] leading-tight'
const noteClass = 'mt-1.5 mb-6 max-w-[24em] leading-relaxed font-medium text-pretty'

/** Everything you can put in the bag. Names and prices are samples. */
export default function MenuSection() {
  const root = useRef(null)
  const { counts, change } = useBag()
  useScrollStage(root, buildReveal)

  return (
    <section
      ref={root}
      id="menu"
      data-page-id="home"
      data-section-id="home-menu"
      aria-labelledby="menu-title"
      className="relative overflow-x-clip bg-surface pt-28 pb-28 text-ink md:pt-[9vw] md:pb-[11vw]"
    >
      <SectionEdge className="fill-surface" />
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full">
        <rect width="100%" height="100%" fill="url(#surface-scales)" />
      </svg>

      <div className="relative px-6 md:px-[8.9vw]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div>
            <p data-editable="home-menu-eyebrow" className="font-accent text-eyebrow italic text-accent-strong">
              Still hungry?
            </p>
            {/* Tight length budget: about 11 characters per line. */}
            <h2
              id="menu-title"
              data-rise=""
              className="font-display text-chapter leading-[1.03] [&_.is-accent]:text-accent-strong"
            >
              <SplitLine>
                <span data-editable="home-menu-title-line-1">THE WHOLE</span>
              </SplitLine>{' '}
              <SplitLine>
                <span data-editable="home-menu-title-line-2">COUNTER.</span>
              </SplitLine>
            </h2>
          </div>
          <p
            data-editable="home-menu-description"
            className="max-w-[19em] pb-[0.6em] text-copy font-medium text-pretty"
          >
            Six things we make all day. Fill your bag here, then show it at the counter.
          </p>
        </div>

        <ul className="mt-24 grid gap-x-7 gap-y-24 sm:grid-cols-2 md:mt-[8.5vw] lg:grid-cols-3 lg:gap-x-[2vw] lg:gap-y-[7.5vw]">
          <MenuCard
            tone="blue"
            count={counts.stack}
            onAdd={() => change('stack', 1)}
            picture={<img data-editable="home-menu-stack-image" src="/images/menu-stack.webp" alt="Three soufflé pancakes stacked with ube cream, blueberries and syrup" />}
            price={<p data-editable="home-menu-stack-price">$14</p>}
            action={<span data-editable="home-menu-stack-add-label">Add to bag</span>}
          >
            <h3 data-editable="home-menu-stack-name" className={nameClass}>Soufflé stack</h3>
            <p data-editable="home-menu-stack-note" className={noteClass}>Three pancakes, ube cream, blueberries, butter on top.</p>
          </MenuCard>
          <MenuCard
            tone="apricot"
            count={counts.cup}
            onAdd={() => change('cup', 1)}
            picture={<img data-editable="home-menu-cup-image" src="/images/cup-dipped.webp" alt="Cookie cup in matcha glaze with fruit and a macaron" />}
            price={<p data-editable="home-menu-cup-price">$9</p>}
            action={<span data-editable="home-menu-cup-add-label">Add to bag</span>}
          >
            <h3 data-editable="home-menu-cup-name" className={nameClass}>Dipped cookie cup</h3>
            <p data-editable="home-menu-cup-note" className={noteClass}>Mochi and fruit in a warm cookie, dunked in matcha.</p>
          </MenuCard>
          <MenuCard
            tone="glaze"
            count={counts.macaron}
            onAdd={() => change('macaron', 1)}
            picture={<img data-editable="home-menu-macaron-image" src="/images/hero-macaron.webp" alt="Hibiscus pink macaron with vanilla filling" />}
            price={<p data-editable="home-menu-macaron-price">$3</p>}
            action={<span data-editable="home-menu-macaron-add-label">Add to bag</span>}
          >
            <h3 data-editable="home-menu-macaron-name" className={nameClass}>Hibiscus macaron</h3>
            <p data-editable="home-menu-macaron-note" className={noteClass}>Crisp shell, vanilla middle, rested overnight.</p>
          </MenuCard>
          <MenuCard
            tone="sun"
            count={counts.latte}
            onAdd={() => change('latte', 1)}
            picture={<img data-editable="home-menu-latte-image" src="/images/menu-latte.webp" alt="Flat white with leaf latte art in a blue cup" />}
            price={<p data-editable="home-menu-latte-price">$5</p>}
            action={<span data-editable="home-menu-latte-add-label">Add to bag</span>}
          >
            <h3 data-editable="home-menu-latte-name" className={nameClass}>Flat white</h3>
            <p data-editable="home-menu-latte-note" className={noteClass}>House roast, two shots, silky milk.</p>
          </MenuCard>
          <MenuCard
            tone="blue"
            count={counts.matcha}
            onAdd={() => change('matcha', 1)}
            picture={<img data-editable="home-menu-matcha-image" src="/images/menu-matcha.webp" alt="Matcha latte with leaf latte art in an orange cup" />}
            price={<p data-editable="home-menu-matcha-price">$6</p>}
            action={<span data-editable="home-menu-matcha-add-label">Add to bag</span>}
          >
            <h3 data-editable="home-menu-matcha-name" className={nameClass}>Matcha latte</h3>
            <p data-editable="home-menu-matcha-note" className={noteClass}>Whisked by hand, sweet only if you ask.</p>
          </MenuCard>
          <MenuCard
            tone="apricot"
            count={counts.cookie}
            onAdd={() => change('cookie', 1)}
            picture={<img data-editable="home-menu-cookie-image" src="/images/hero-cookie.webp" alt="Matcha cookie studded with white chocolate" />}
            price={<p data-editable="home-menu-cookie-price">$5</p>}
            action={<span data-editable="home-menu-cookie-add-label">Add to bag</span>}
          >
            <h3 data-editable="home-menu-cookie-name" className={nameClass}>Matcha cookie</h3>
            <p data-editable="home-menu-cookie-note" className={noteClass}>Soft centre, white chocolate, baked every hour.</p>
          </MenuCard>
        </ul>
      </div>
    </section>
  )
}
