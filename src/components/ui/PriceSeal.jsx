const edge = Array.from({ length: 193 }, (_, i) => {
  const a = (i / 192) * Math.PI * 2
  const r = 46.5 + 3.5 * Math.cos(a * 24)
  return `${(50 + Math.cos(a) * r).toFixed(2)} ${(50 + Math.sin(a) * r).toFixed(2)}`
}).join('L')

/** Scalloped price seal: `label` turns slowly around the rim. */
export default function PriceSeal({ className = '', label, children }) {
  return (
    <div data-seal="" className={`@container grid place-items-center ${className}`}>
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="spin-slow absolute inset-0 size-full fill-accent-strong"
      >
        <path d={`M${edge}Z`} />
      </svg>
      {label}
      <div className="relative -rotate-8 text-center font-display text-[length:37cqw] leading-none text-on-accent">
        {children}
      </div>
    </div>
  )
}
