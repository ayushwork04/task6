import PriceSeal from './PriceSeal.jsx'

const tones = {
  blue: 'bg-background text-text',
  apricot: 'bg-panel text-ink',
  glaze: 'bg-glaze text-ink',
  sun: 'bg-accent text-ink',
}

/** One product: the picture leans out of a coloured panel, price on a seal. */
export default function MenuCard({ tone, picture, price, count, onAdd, action, children }) {
  return (
    <li data-card="" className={`group relative flex flex-col rounded-[2.2rem] ${tones[tone]}`}>
      <div className="relative mx-auto -mt-[16%] aspect-[1.12] w-[84%]">
        <div className="menu-picture absolute inset-0">{picture}</div>
        <PriceSeal className="absolute right-[-7%] bottom-[2%] size-[clamp(4.4rem,6.3vw,6.6rem)]">
          {price}
        </PriceSeal>
      </div>
      <div className="flex flex-1 flex-col items-start px-7 pt-5 pb-7">
        {children}
        <button
          type="button"
          onClick={onAdd}
          className="mt-auto inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-text px-6 leading-none font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-text group-[.bg-background]:hover:bg-accent group-[.bg-background]:hover:text-ink"
        >
          {action}
          {count > 0 && (
            <span
              key={count}
              className="grid size-6 place-items-center rounded-full bg-accent-strong text-sm font-bold text-on-accent transition-transform duration-300 starting:scale-150"
            >
              {count}
            </span>
          )}
        </button>
      </div>
    </li>
  )
}
