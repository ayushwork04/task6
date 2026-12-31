import { noise } from './stageMath.js'

const SIZE = 100
const PAD = 60
let context

function pen(family) {
  if (!context) {
    const canvas = document.createElement('canvas')
    canvas.width = 340
    canvas.height = 200
    context = canvas.getContext('2d', { willReadFrequently: true })
  }
  context.font = `${SIZE}px ${family}`
  return context
}

/**
 * Splitting a word into boxes drops its kerning. This returns, per character,
 * the space (in em) that puts each one back where the unsplit text has it.
 */
export function kerningOf(text, family) {
  const ink = pen(family)
  const width = (part) => ink.measureText(part).width
  let owed = 0
  return [...text].map((char, i, all) => {
    const before = all.slice(0, i).join('')
    const shift = width(before + char) - width(before) - width(char) + owed
    owed = /\s/.test(char) ? shift : 0
    return owed || /\s/.test(char) ? 0 : Math.round(shift * 10) / 1000
  })
}

/** Where each character stands on the baseline: [start, end] runs in em. */
export function feetOf(text, family) {
  const ink = pen(family)
  return [...text].map((char) => {
    ink.clearRect(0, 0, 340, 200)
    ink.fillText(char, PAD, 120)
    const row = ink.getImageData(0, 115, 340, 1).data
    const runs = []
    let start = -1
    for (let x = 0; x < 340; x += 1) {
      const solid = row[x * 4 + 3] > 128
      if (solid && start < 0) start = x
      if (!solid && start >= 0) {
        if (x - start > 5) runs.push([(start - PAD) / SIZE, (x - PAD) / SIZE])
        start = -1
      }
    }
    return runs
  })
}

/** Wavy waterline across one glyph, as a clip-path that follows --line. */
export function coatPath(seed, lift = 0) {
  const points = Array.from({ length: 15 }, (_, i) => {
    const x = -0.35 + i * 0.13
    const y =
      0.03 * Math.sin(x * 11 + seed * 2.1) + 0.012 * Math.sin(x * 23 + seed) - lift + noise(seed) * 0.03
    return `${x.toFixed(2)}em calc(var(--line) + ${y.toFixed(3)}em)`
  })
  return `polygon(${points.join(',')},1.5em 2em,-0.35em 2em)`
}
