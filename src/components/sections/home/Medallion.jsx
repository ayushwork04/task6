const rim = Array.from({ length: 145 }, (_, i) => {
  const a = (i / 144) * Math.PI * 2
  const r = 95 + 5 * Math.cos(a * 30)
  return `${(100 + Math.cos(a) * r).toFixed(2)} ${(100 + Math.sin(a) * r).toFixed(2)}`
}).join('L')

/** Porthole that rises with the ribbon while matcha fills it. */
export default function Medallion({ children }) {
  return (
    <div
      data-medallion=""
      className="absolute top-0 left-0 z-10 aspect-square w-[clamp(8rem,25vw,24rem)]"
    >
      <svg viewBox="0 0 200 200" aria-hidden="true" className="size-full">
        <defs>
          <clipPath id="medallion-hole">
            <circle cx="100" cy="100" r="74" />
          </clipPath>
        </defs>
        <g data-medallion-rim="">
          <path d={`M${rim}Z`} className="fill-accent-strong" />
          <circle cx="100" cy="100" r="83" className="fill-none stroke-surface" strokeWidth="3.5" />
        </g>
        <circle cx="100" cy="100" r="74" className="fill-background" />
        <g clipPath="url(#medallion-hole)">
          <g data-medallion-fill="">
            <path
              d="M-60 100q20 -10 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0V320H-60Z"
              className="fill-glaze"
            />
            <path
              d="M-60 112q20 9 40 0t40 0 40 0 40 0 40 0 40 0 40 0 40 0V320H-60Z"
              className="fill-glaze-deep"
            />
          </g>
        </g>
      </svg>
      <div data-medallion-food="" className="absolute top-[32%] left-[32%] w-[36%]">
        {children}
      </div>
    </div>
  )
}
