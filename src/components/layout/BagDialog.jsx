import { useState } from 'react'
import { useBag } from '../../hooks/useBag.js'

const rowClass = 'flex items-center gap-4 py-4 [&[hidden]]:hidden'
const imageClass = 'size-18 object-contain'
const stepClass =
  'grid size-9 cursor-pointer place-items-center rounded-full bg-background text-lg leading-none font-bold text-text transition hover:bg-background-deep disabled:cursor-default disabled:opacity-35'

function Stepper({ id }) {
  const { counts, change } = useBag()
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label="Remove one"
        className={stepClass}
        disabled={counts[id] === 0}
        onClick={() => change(id, -1)}
      >
        &minus;
      </button>
      <output className="w-5 text-center font-bold tabular-nums">{counts[id]}</output>
      <button
        type="button"
        aria-label="Add one"
        className={stepClass}
        onClick={() => change(id, 1)}
      >
        +
      </button>
    </div>
  )
}

/** Native <dialog>: focus trap, Escape and focus restore come from the browser. */
export default function BagDialog({ ref }) {
  const { counts, total } = useBag()
  // The two house specials are always listed, the rest once it was added. A row
  // stays until the bag is closed, so stepping back to zero never removes the
  // button that was just pressed.
  const [kept, setKept] = useState(() => new Set())
  const added = Object.keys(counts).filter((id) => counts[id] > 0 && !kept.has(id))
  if (added.length) setKept(new Set([...kept, ...added]))

  return (
    <dialog
      ref={ref}
      data-section-id="shared-bag"
      aria-labelledby="bag-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      onClose={() => setKept(new Set(Object.keys(counts).filter((id) => counts[id] > 0)))}
      className="bag-dialog m-0 ml-auto h-dvh max-h-none w-full max-w-md translate-x-0 bg-surface text-ink transition-transform duration-500 ease-out motion-safe:starting:open:translate-x-full"
    >
      <div className="flex min-h-full flex-col p-7 md:p-9">
        <div className="flex items-center justify-between">
          <h2
            id="bag-title"
            data-editable="shared-bag-title"
            className="font-display text-4xl"
          >
            Your bag
          </h2>
          <form method="dialog">
            <button className="cursor-pointer rounded-full border-2 border-ink px-5 py-2 text-sm font-bold transition hover:bg-ink hover:text-text">
              <span data-editable="shared-bag-close-label">Close</span>
            </button>
          </form>
        </div>

        <ul className="mt-8 divide-y-2 divide-ink/10">
          <li className={rowClass}>
            <img
              data-editable="shared-bag-stack-image"
              src="/images/menu-stack.webp"
              alt=""
              className={imageClass}
            />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-stack-name" className="text-lg font-bold">
                Soufflé stack
              </h3>
              <p data-editable="shared-bag-stack-note" className="text-sm text-ink-muted">
                Ube cream, blueberries, butter
              </p>
            </div>
            <Stepper id="stack" />
          </li>
          <li className={rowClass}>
            <img
              data-editable="shared-bag-cup-image"
              src="/images/cup-dipped.webp"
              alt=""
              className={imageClass}
            />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-cup-name" className="text-lg font-bold">
                Dipped cookie cup
              </h3>
              <p data-editable="shared-bag-cup-note" className="text-sm text-ink-muted">
                Mochi, fruit, matcha glaze
              </p>
            </div>
            <Stepper id="cup" />
          </li>
          <li hidden={!kept.has('macaron')} className={rowClass}>
            <img data-editable="shared-bag-macaron-image" src="/images/hero-macaron.webp" alt="" className={imageClass} />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-macaron-name" className="text-lg font-bold">Hibiscus macaron</h3>
              <p data-editable="shared-bag-macaron-note" className="text-sm text-ink-muted">Vanilla middle</p>
            </div>
            <Stepper id="macaron" />
          </li>
          <li hidden={!kept.has('latte')} className={rowClass}>
            <img data-editable="shared-bag-latte-image" src="/images/menu-latte.webp" alt="" className={imageClass} />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-latte-name" className="text-lg font-bold">Flat white</h3>
              <p data-editable="shared-bag-latte-note" className="text-sm text-ink-muted">House roast, two shots</p>
            </div>
            <Stepper id="latte" />
          </li>
          <li hidden={!kept.has('matcha')} className={rowClass}>
            <img data-editable="shared-bag-matcha-image" src="/images/menu-matcha.webp" alt="" className={imageClass} />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-matcha-name" className="text-lg font-bold">Matcha latte</h3>
              <p data-editable="shared-bag-matcha-note" className="text-sm text-ink-muted">Whisked by hand</p>
            </div>
            <Stepper id="matcha" />
          </li>
          <li hidden={!kept.has('cookie')} className={rowClass}>
            <img data-editable="shared-bag-cookie-image" src="/images/hero-cookie.webp" alt="" className={imageClass} />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-cookie-name" className="text-lg font-bold">Matcha cookie</h3>
              <p data-editable="shared-bag-cookie-note" className="text-sm text-ink-muted">White chocolate</p>
            </div>
            <Stepper id="cookie" />
          </li>
          <li hidden={!kept.has('box')} className={rowClass}>
            <img data-editable="shared-bag-box-image" src="/images/treat-box.webp" alt="" className={imageClass} />
            <div className="min-w-0 flex-1">
              <h3 data-editable="shared-bag-box-name" className="text-lg font-bold">Box of six</h3>
              <p data-editable="shared-bag-box-note" className="text-sm text-ink-muted">Macaron, cookies, mochi</p>
            </div>
            <Stepper id="box" />
          </li>
        </ul>

        <div aria-live="polite" className="mt-auto pt-8 leading-relaxed">
          <p hidden={total > 0} data-editable="shared-bag-empty-message">
            Nothing in here yet. Add a stack or a cookie cup to get going.
          </p>
          {/* Honest state: no payment or ordering service is connected. */}
          <p hidden={total === 0} data-editable="shared-bag-ready-message">
            Show this at the counter and we’ll start whipping. Online checkout isn’t open yet.
          </p>
        </div>
      </div>
    </dialog>
  )
}
