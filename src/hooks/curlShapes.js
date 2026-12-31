/**
 * How a flat round sheet uncurls. Each shape is the outline of the sheet at one
 * moment: far tip, four points along the upper edge, near tip, then four points
 * back along the lower edge, in sheet widths from the centre of its image.
 * After the last one the sheet tilts level and becomes the untouched image.
 */
const SHAPES = [
  { at: 0.0, curl: 1, edge: [[0.117, 0.706], [0.188, 0.723], [0.317, 0.817], [0.482, 0.969], [0.599, 1.11], [0.623, 1.321], [0.435, 1.368], [0.176, 1.227], [0.082, 1.063], [0.063, 0.852]] },
  { at: 0.095, curl: 1, edge: [[0.059, 0.261], [0.129, 0.277], [0.258, 0.371], [0.423, 0.523], [0.54, 0.664], [0.564, 0.875], [0.376, 0.922], [0.117, 0.781], [0.023, 0.617], [0.004, 0.406]] },
  { at: 0.198, curl: 0.95, edge: [[-0.129, -0.157], [-0.082, -0.138], [0.012, 0.031], [0.188, 0.183], [0.399, 0.312], [0.587, 0.617], [0.329, 0.735], [0.047, 0.547], [-0.129, 0.277], [-0.195, 0.008]] },
  { at: 0.31, curl: 0.85, edge: [[-0.292, -0.192], [-0.165, -0.208], [0.023, -0.098], [0.223, 0.078], [0.423, 0.254], [0.54, 0.594], [0.282, 0.676], [0.035, 0.43], [-0.094, 0.137], [-0.231, -0.086]] },
  { at: 0.413, curl: 0.75, edge: [[-0.353, -0.22], [-0.188, -0.232], [0.047, -0.152], [0.258, 0.019], [0.364, 0.242], [0.341, 0.453], [0.106, 0.441], [-0.059, 0.277], [-0.16, 0.054], [-0.271, -0.121]] },
  { at: 0.524, curl: 0.6, edge: [[-0.395, -0.236], [-0.188, -0.272], [0.047, -0.208], [0.235, -0.051], [0.329, 0.16], [0.345, 0.364], [0.141, 0.359], [-0.059, 0.23], [-0.193, 0.043], [-0.31, -0.121]] },
  { at: 0.683, curl: 0.42, edge: [[-0.414, -0.232], [-0.235, -0.286], [0.035, -0.222], [0.247, -0.051], [0.336, 0.148], [0.324, 0.341], [0.129, 0.305], [-0.059, 0.195], [-0.24, 0.059], [-0.372, -0.091]] },
  { at: 0.746, curl: 0.28, edge: [[-0.435, -0.168], [-0.294, -0.321], [0.012, -0.269], [0.27, -0.086], [0.376, 0.137], [0.352, 0.312], [0.169, 0.294], [-0.059, 0.223], [-0.263, 0.113], [-0.404, -0.021]] },
]
const TILT = { at: 0.841, turn: 0.16, rise: -0.05 }
/** The curl runs along this direction of the flat sheet. */
const AXIS = 0.36
const ALONG = 28
const ACROSS = 12
const POINTS = 10

const mix = (a, b, t) => a + (b - a) * t

/** Smooth curve through `values` at `times`, coming to rest at the last one. */
function curve(times, values, at) {
  const last = times.length - 1
  if (at >= times[last]) return values[last]
  const i = Math.max(0, times.findIndex((time) => time > at) - 1)
  const slope = (k) => {
    if (k === last) return 0
    const from = Math.max(0, k - 1)
    const to = Math.min(last, k + 1)
    return (values[to] - values[from]) / (times[to] - times[from])
  }
  const span = times[i + 1] - times[i]
  const t = Math.max(0, at - times[i]) / span
  const rest = 1 - t
  return (
    values[i] * (1 + 2 * t) * rest * rest +
    slope(i) * span * t * rest * rest +
    values[i + 1] * t * t * (3 - 2 * t) -
    slope(i + 1) * span * t * t * rest
  )
}

/** Smooth closed curve through the outline points; `at` counts in points. */
function around(points, at) {
  const i = Math.floor(at)
  const t = at - i
  const [a, b, c, d] = [-1, 0, 1, 2].map((k) => points[(i + k + POINTS) % POINTS])
  return [0, 1].map(
    (k) => b[k] + 0.5 * t * (c[k] - a[k] + t * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + t * (3 * (b[k] - c[k]) + d[k] - a[k]))),
  )
}

/**
 * Mesh of a round sheet. `box` is the outline of the sheet in its image (left,
 * top, right, bottom, 0..1) and `aspect` the image height over its width.
 * `shape(open)` returns x, y, u, v, light for every vertex, `open` being 0..1.
 */
export function createSheetMesh(box, aspect) {
  const centre = [(box[0] + box[2]) / 2, (box[1] + box[3]) / 2]
  // A little wider than the outline, so ragged edges stay inside the mesh.
  const reach = [(box[2] - box[0]) * 0.52, (box[3] - box[1]) * 0.52]
  const place = (x, y) => {
    const u = centre[0] + x * reach[0]
    const v = centre[1] + y * reach[1]
    return [u - 0.5, (v - 0.5) * aspect, u, v]
  }
  const onDisc = (along, side) => [
    along * Math.cos(AXIS) - side * Math.sin(AXIS),
    along * Math.sin(AXIS) + side * Math.cos(AXIS),
  ]
  const flat = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * Math.PI * 2
    return place(...onDisc(-Math.cos(angle), -Math.sin(angle)))
  })
  const tilted = flat.map(([x, y]) => [
    x * Math.cos(TILT.turn) - y * Math.sin(TILT.turn),
    x * Math.sin(TILT.turn) + y * Math.cos(TILT.turn) + TILT.rise,
  ])
  const steps = [...SHAPES, { at: TILT.at, curl: 0, edge: tilted }, { at: 1, curl: 0, edge: flat }]
  const times = steps.map((step) => step.at)
  // Shapes are kept as offsets from the flat sheet, so the end is exact.
  const offsets = flat.map((point, i) => [0, 1].map((k) => steps.map((step) => step.edge[i][k] - point[k])))
  const curls = steps.map((step) => step.curl)

  const indices = []
  for (let i = 0; i < ALONG; i += 1) {
    for (let j = 0; j < ACROSS; j += 1) {
      const a = i * (ACROSS + 1) + j
      const b = a + ACROSS + 1
      indices.push(a, b, a + 1, a + 1, b, b + 1)
    }
  }
  const vertices = new Float32Array((ALONG + 1) * (ACROSS + 1) * 5)

  const shape = (open) => {
    const edge = offsets.map((pair) => pair.map((values) => curve(times, values, open)))
    const curl = Math.max(0, curve(times, curls, open))
    let n = 0
    for (let i = 0; i <= ALONG; i += 1) {
      const angle = (i / ALONG) * Math.PI
      const turn = (i / ALONG) * (POINTS / 2)
      const upper = around(edge, turn)
      const lower = around(edge, (POINTS - turn) % POINTS)
      for (let j = 0; j <= ACROSS; j += 1) {
        const side = (j / ACROSS) * 2 - 1
        const [x, y, u, v] = place(...onDisc(-Math.cos(angle), side * Math.sin(angle)))
        const t = (side + 1) / 2
        // The side that bends away and the far tip fall into shade.
        const shade = curl * (0.34 * t * t + 0.2 * (1 - i / ALONG) ** 2)
        vertices.set([x + mix(upper[0], lower[0], t), y + mix(upper[1], lower[1], t), u, v, 1 - shade], n)
        n += 5
      }
    }
    return { vertices, curl }
  }
  return { indices: new Uint16Array(indices), shape }
}
