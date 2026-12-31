/** Repeatable pseudo-random number in [0, 1). */
export const noise = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}

/** Height of the ribbon's wavy edge, in px, for x given as 0..1 of the width. */
export const waveAt = (x, width) =>
  width * (0.0085 * Math.sin(x * 7.4 + 0.9) + 0.0045 * Math.sin(x * 15.2 + 2.1))

export function wavePath(width, depth) {
  const points = Array.from({ length: 49 }, (_, i) => {
    const x = i / 48
    return `${(x * width).toFixed(1)} ${(depth + waveAt(x, width)).toFixed(2)}`
  })
  return `M${points.join('L')}V${depth * 3}H0Z`
}

/** Row of thick rounded drips hanging from y = 0. `grow` stretches them. */
export function dripPath(width, height, grow) {
  const count = Math.max(9, Math.round(width / 46))
  const step = width / count
  let d = `M0 -4H${width}V${height * 0.12}`
  for (let i = count - 1; i >= 0; i -= 1) {
    const right = (i + 1) * step
    const half = step * (0.2 + 0.1 * noise(i + 3))
    const mid = right - step / 2
    const drop = height * (0.16 + (0.18 + 0.62 * noise(i * 5 + 1) ** 1.6) * grow)
    const roof = height * (0.05 + 0.06 * noise(i * 9 + 4))
    d += `L${mid + half + step * 0.16} ${roof}Q${mid + half} ${roof} ${mid + half} ${roof + step * 0.14}`
    d += `V${drop}A${half} ${half} 0 0 1 ${mid - half} ${drop}V${roof + step * 0.14}`
    d += `Q${mid - half} ${roof} ${mid - half - step * 0.16} ${roof}`
  }
  return `${d}L0 ${height * 0.08}Z`
}

/** Ragged growing hole, as a CSS polygon around (cx, cy). */
export function burstPolygon(cx, cy, radius) {
  const points = Array.from({ length: 180 }, (_, i) => {
    const a = (i / 180) * Math.PI * 2
    const r =
      radius *
      (1 + 0.1 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 7 + 2.4) + 0.035 * Math.sin(a * 13) + 0.02 * Math.sin(a * 29 + 4) + 0.025 * noise(i))
    return `${(cx + Math.cos(a) * r).toFixed(1)}px ${(cy + Math.sin(a) * r).toFixed(1)}px`
  })
  return `polygon(${points.join(',')})`
}
