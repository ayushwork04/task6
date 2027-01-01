import { useBag } from '../../hooks/useBag.js'

const linkClass =
  'group relative py-2.5 text-nav leading-none font-semibold transition-opacity hover:opacity-80'
const lineClass =
  'absolute inset-x-0 bottom-0 h-0.5 origin-right scale-x-0 rounded-full bg-current transition-transform duration-500 group-aria-[current=true]:origin-left group-aria-[current=true]:scale-x-100'

export default function Header({ active, tone, solid }) {
  const { total, open } = useBag()

  return (
    <header
      data-section-id="shared-header"
      className={`pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-wrap items-center gap-x-[5.4vw] px-5 pt-3 transition-colors duration-300 md:pt-[1.72vw] md:pr-[3.2vw] md:pb-[1.1vw] md:pl-[3.4vw] ${
        tone === 'light' ? 'text-ink' : 'text-text'
      } ${solid ? 'bg-background-deep' : ''}`}
    >
      <a href="#top" className="pointer-events-auto flex items-center gap-[0.4em] text-brand">
        <img
          data-editable="shared-header-logo-image"
          src="/images/logo.svg"
          alt=""
          className="h-[1.25em] w-auto max-w-28 object-contain"
        />
        <span
          data-editable="shared-header-business-name"
          className="font-display leading-none"
        >
          Wobble
        </span>
      </a>

      <nav
        aria-label="Chapters"
        className="pointer-events-auto order-last flex w-full gap-x-[4.6vw] md:order-none md:w-auto md:gap-[2.85vw]"
      >
        <a href="#stack" aria-current={active === 'stack'} className={linkClass}>
          <span data-editable="shared-header-nav-stack">The stack</span>
          <span className={lineClass} aria-hidden="true" />
        </a>
        <a href="#fold" aria-current={active === 'fold'} className={linkClass}>
          <span data-editable="shared-header-nav-fold">The fold</span>
          <span className={lineClass} aria-hidden="true" />
        </a>
        <a href="#order" aria-current={active === 'order'} className={linkClass}>
          <span data-editable="shared-header-nav-order">Order</span>
          <span className={lineClass} aria-hidden="true" />
        </a>
        <a href="#menu" aria-current={active === 'menu'} className={linkClass}>
          <span data-editable="shared-header-nav-menu">Menu</span>
          <span className={lineClass} aria-hidden="true" />
        </a>
        <a href="#visit" aria-current={active === 'visit'} className={linkClass}>
          <span data-editable="shared-header-nav-visit">Visit</span>
          <span className={lineClass} aria-hidden="true" />
        </a>
      </nav>

      <button
        type="button"
        onClick={open}
        className="pointer-events-auto ml-auto flex cursor-pointer items-center gap-[0.7em] rounded-full bg-pill py-[0.5em] pr-[0.53em] pl-[1.18em] text-nav leading-none font-bold text-text ring-text/0 transition hover:ring-4 hover:ring-text/20"
      >
        <span data-editable="shared-header-bag-label">Bag</span>
        <span
          key={total}
          className="grid size-[1.82em] place-items-center rounded-full bg-accent-strong text-on-accent transition-transform duration-300 starting:scale-150"
        >
          {total}
        </span>
      </button>
    </header>
  )
}
