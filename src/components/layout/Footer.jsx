import SectionEdge from '../ui/SectionEdge.jsx'

const linkClass = 'w-max underline-offset-[0.3em] hover:underline hover:decoration-2'

export default function Footer() {
  return (
    <footer
      data-section-id="shared-footer"
      className="relative overflow-hidden bg-glaze pt-[calc(max(4.5rem,10.5vw)+1.5rem)] text-ink"
    >
      <SectionEdge kind="drip" className="fill-surface" />
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-10 px-6 text-copy font-semibold md:px-[8.9vw]">
        <p data-editable="shared-footer-tagline" className="max-w-[15em] font-accent text-eyebrow font-normal text-balance italic">
          Soft pancakes, warm cookies, plenty of matcha.
        </p>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3">
          <a href="#stack" className={linkClass}>
            <span data-editable="shared-footer-nav-stack">The stack</span>
          </a>
          <a href="#fold" className={linkClass}>
            <span data-editable="shared-footer-nav-fold">The fold</span>
          </a>
          <a href="#menu" className={linkClass}>
            <span data-editable="shared-footer-nav-menu">Menu</span>
          </a>
          <a href="#visit" className={linkClass}>
            <span data-editable="shared-footer-nav-visit">Visit</span>
          </a>
          <a href="#top" className={linkClass}>
            <span data-editable="shared-footer-nav-top">Back to top</span>
          </a>
        </nav>
      </div>

      {/* Same name as in the header; change both together. */}
      <p
        data-editable="shared-footer-business-name"
        className="mt-10 text-center font-display text-[clamp(4.5rem,21.5vw,30rem)] leading-[0.86] wrap-anywhere"
      >
        Wobble
      </p>
      <p
        data-editable="shared-footer-legal"
        className="bg-ink px-6 py-5 text-center text-sm font-medium text-balance text-text"
      >
        Wobble is a made-up café. Prices, hours, address and contact details are samples.
      </p>
    </footer>
  )
}
