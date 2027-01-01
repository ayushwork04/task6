/** Decorative scroll position; the header nav carries the real links. */
export default function ProgressRail({ tone, hidden, markerRef }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-1/2 left-[2.4vw] z-40 hidden h-[24svh] w-px -translate-y-1/2 bg-current/25 transition duration-300 md:block ${
        tone === 'light' ? 'text-ink' : 'text-text'
      } ${hidden ? 'opacity-0' : ''}`}
    >
      <span className="absolute top-0 left-1/2 size-1.5 -translate-1/2 rounded-full bg-current" />
      <span className="absolute top-1/3 left-1/2 size-1.5 -translate-1/2 rounded-full bg-current" />
      <span className="absolute top-2/3 left-1/2 size-1.5 -translate-1/2 rounded-full bg-current" />
      <span className="absolute top-full left-1/2 size-1.5 -translate-1/2 rounded-full bg-current" />
      <span ref={markerRef} className="absolute top-0 left-1/2 -translate-1/2">
        <svg viewBox="0 0 12 18" className="h-4.5 w-3 fill-accent-strong">
          <path d="M6 0c1 5 6 7 6 12a6 6 0 0 1-12 0C0 7 5 5 6 0z" />
        </svg>
      </span>
    </div>
  )
}
