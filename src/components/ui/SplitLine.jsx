import { Children, isValidElement, useEffect, useRef, useState } from 'react'
import { coatPath, feetOf, kerningOf } from '../../hooks/glyphs.js'
import { noise } from '../../hooks/stageMath.js'

function initialText(children) {
  const child = Children.toArray(children).find(isValidElement)
  return typeof child?.props.children === 'string' ? child.props.children : ''
}

/** Drips hang only from the parts of the letter that touch the baseline. */
function Drips({ seed, kind, feet = [] }) {
  const spacing = kind === 'dip' ? 0.12 : 0.085
  return feet.flatMap(([start, end], f) => {
    const count = Math.max(1, Math.round((end - start) / spacing))
    const pitch = (end - start) / count
    return Array.from({ length: count }, (_, d) => {
      const n = seed * 7 + f * 5 + d * 3
      const width = Math.min(pitch * 1.02, 0.15) * (0.72 + noise(n + 1) * 0.28)
      const height =
        kind === 'dip' ? 0.07 + noise(n) ** 4 * 0.27 : 0.03 + noise(n) ** 2 * 0.13
      return (
        <span
          key={`${f}-${d}`}
          className="split-drip"
          style={{
            left: `${(start + (d + 0.5) * pitch).toFixed(3)}em`,
            '--w': `${width.toFixed(3)}em`,
            '--h': `${height.toFixed(3)}em`,
          }}
        />
      )
    })
  })
}

/** Words with the position of their first character in the whole line. */
function wordsOf(text) {
  return [...text.matchAll(/\S+|\s+/gu)].map((match) => ({
    word: match[0],
    start: [...text.slice(0, match.index)].length,
    blank: /^\s/.test(match[0]),
  }))
}

function Characters({ text, kerning, feet, inverse, drips }) {
  const accentColour = inverse ? 'text-accent-strong' : 'text-accent'
  return (
    <span
      aria-hidden="true"
      data-chars={inverse ? 'inverse' : 'main'}
      className={`split-overlay ${inverse ? 'text-ink' : ''}`}
    >
      {wordsOf(text).map(({ word, start, blank }) =>
        blank ? (
          word
        ) : (
          <span className="split-word" key={start}>
            {[...word].map((char, c, all) => {
              const accent = c === all.length - 1 && /[.,!?]/.test(char)
              const seed = start + c + all.length
              return (
                <span
                  key={c}
                  className={`split-char ${accent ? `is-accent ${accentColour}` : ''}`}
                  style={{
                    marginLeft: `${kerning[start + c] ?? 0}em`,
                  }}
                >
                  {drips && <Drips seed={seed} kind={drips} feet={feet[start + c]} />}
                  <span className="relative">{char}</span>
                  {drips === 'dip' && (
                    <>
                      <span className="split-coat text-glaze-shine" style={{ clipPath: coatPath(seed, 0.03) }}>
                        {char}
                      </span>
                      <span className="split-coat text-glaze-coat" style={{ clipPath: coatPath(seed) }}>
                        {char}
                      </span>
                    </>
                  )}
                </span>
              )
            })}
          </span>
        ),
      )}
    </span>
  )
}

/**
 * One animated heading line. The child is the native, editable text and is
 * never touched: it keeps the layout, the selection and the accessible name.
 * An aria-hidden overlay mirrors it character by character for the timelines.
 * If the text is replaced in the DOM, the overlay is rebuilt from the new value
 * and `split:change` asks the surrounding stage to rebuild its animation.
 *
 * `drips` lets the letters melt; `dipped` shows them coated in glaze.
 */
export default function SplitLine({ children, inverse = false, drips = false, dipped = false }) {
  const root = useRef(null)
  const [text, setText] = useState(() => initialText(children))
  const [metrics, setMetrics] = useState({ kerning: [], feet: [] })

  useEffect(() => {
    const source = root.current.querySelector('[data-editable]')
    const observer = new MutationObserver(() => setText(source.textContent))
    observer.observe(source, { characterData: true, childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    let current = true
    const { fontFamily } = getComputedStyle(root.current)
    document.fonts.load(`100px ${fontFamily}`, text).then(() => {
      if (!current) return
      setMetrics({ kerning: kerningOf(text, fontFamily), feet: feetOf(text, fontFamily) })
    })
    return () => {
      current = false
    }
  }, [text])

  const first = useRef(text)
  useEffect(() => {
    if (first.current === text) return
    first.current = text
    root.current.dispatchEvent(new CustomEvent('split:change', { bubbles: true }))
  }, [text])

  const shared = { text, ...metrics }
  return (
    <span ref={root} data-split="" className={`split-line ${dipped ? 'split-dipped' : ''}`}>
      {children}
      <Characters {...shared} drips={dipped ? 'dip' : drips && 'melt'} />
      {inverse && <Characters {...shared} inverse />}
    </span>
  )
}
