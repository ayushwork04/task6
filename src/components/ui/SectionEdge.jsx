import { dripPath } from '../../hooks/stageMath.js'

const wave = Array.from({ length: 97 }, (_, i) => {
  const x = i * 15
  return `${x} ${(20 + 11 * Math.sin(x / 92) + 5 * Math.sin(x / 41 + 2)).toFixed(1)}`
}).join('L')
const shapes = { wave: `M0 42L${wave}L1440 42Z`, drip: dripPath(1440, 130, 1) }

/**
 * Decorative border between two sections, in the colour given by `className`.
 * `wave` rises from the top of its section, `drip` hangs from it.
 */
export default function SectionEdge({ kind = 'wave', className }) {
  const drip = kind === 'drip'
  return (
    <svg
      aria-hidden="true"
      viewBox={drip ? '0 0 1440 150' : '0 0 1440 40'}
      preserveAspectRatio="xMidYMin slice"
      className={`pointer-events-none absolute inset-x-0 w-full ${
        drip ? 'top-0 h-[max(4.5rem,10.5vw)]' : 'bottom-full -mb-px h-[clamp(1.4rem,2.7vw,2.7rem)]'
      } ${className}`}
    >
      <path d={shapes[kind]} />
    </svg>
  )
}
