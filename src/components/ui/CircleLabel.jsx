import { useEffect, useRef, useState } from 'react'

/**
 * Sets a short label around the rim of a seal, twice. The child is the native
 * editable text; the ring of letters is an aria-hidden mirror of it.
 */
export default function CircleLabel({ children }) {
  const root = useRef(null)
  const [text, setText] = useState('')

  useEffect(() => {
    const source = root.current.querySelector('[data-editable]')
    const read = () => setText(source.textContent)
    read()
    const observer = new MutationObserver(read)
    observer.observe(source, { characterData: true, childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  const letters = [...`${text} · ${text} · `]
  return (
    <div ref={root} className="absolute inset-0 text-on-accent">
      <div className="absolute inset-x-[28%] bottom-[14%] overflow-hidden text-center text-[0.4rem] leading-none whitespace-nowrap text-transparent">
        {children}
      </div>
      <div aria-hidden="true" className="spin-slow absolute inset-0 text-[length:9.4cqw] font-bold">
        {letters.map((letter, i) => (
          <span
            key={i}
            className="absolute top-[9.5%] left-1/2 h-[40.5%] w-[1em] -ml-[0.5em] origin-bottom text-center leading-none"
            style={{ rotate: `${(i / letters.length) * 360}deg` }}
          >
            {letter}
          </span>
        ))}
      </div>
    </div>
  )
}
