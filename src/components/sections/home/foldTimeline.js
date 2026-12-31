import { gsap } from 'gsap'
import { burstPolygon, noise } from '../../../hooks/stageMath.js'
import { scrubStage } from '../../../hooks/useScrollStage.js'

/**
 * Falling food, in landing order. `from` is where it hangs, in % of the screen;
 * `flat` is its place in the pile on the open cookie and `heap` its place in the
 * pile on top of the cup, both as a share of the food unit from the cookie
 * centre. `size` is the image width in the same unit, `turn` the resting angle
 * and `lean` how far the piece is turned away from the viewer while it hangs.
 */
const ITEMS = {
  'mochi-milk': { from: [60.5, 66], flat: [-0.17, -0.09], heap: [-0.098, -0.165], size: 0.345, turn: -12, lean: 0 },
  'mochi-matcha': { from: [74.5, 74], flat: [0.18, -0.09], heap: [0.104, -0.165], size: 0.345, turn: 14, lean: 0 },
  'mochi-pink': { from: [67.5, 54], flat: [-0.03, -0.045], heap: [0, -0.18], size: 0.335, turn: 6, lean: 0 },
  macaron: { from: [72, 41.5], flat: [0.075, 0.02], heap: [0.058, -0.22], size: 0.205, turn: -20, lean: 0 },
  'berry-two': { from: [77.3, 57], flat: [0.045, -0.085], heap: [0.013, -0.23], size: 0.19, turn: 10, lean: 0 },
  star: { from: [60.5, 46], flat: [-0.225, -0.005], heap: [-0.117, -0.205], size: 0.17, turn: 30, lean: 52 },
  dragonfruit: { from: [77.6, 31], flat: [0.185, 0], heap: [0.13, -0.215], size: 0.19, turn: 12, lean: -38 },
  almond: { from: [58.4, 30], flat: [-0.075, 0.045], heap: [-0.046, -0.215], size: 0.14, turn: -60, lean: 30 },
  'peach-two': { from: [67, 24.5], flat: [-0.145, -0.02], heap: [-0.007, -0.26], size: 0.21, turn: 18, lean: 22 },
  cookie: { from: [71.8, 12.5], flat: [0.105, -0.045], heap: [0.098, -0.275], size: 0.18, turn: -10, lean: 34 },
  'berry-one': { from: [59, 9], flat: [-0.05, -0.015], heap: [-0.065, -0.245], size: 0.115, turn: 40, lean: 0 },
  'berry-three': { from: [75.4, 0], flat: [0.15, 0.015], heap: [0.039, -0.305], size: 0.1, turn: 120, lean: 0 },
  leaf: { from: [66, -9], flat: [0.03, -0.01], heap: [-0.026, -0.315], size: 0.19, turn: 24, lean: -30 },
  peach: { from: [70.5, -16], flat: [-0.215, 0.025], heap: [-0.117, -0.265], size: 0.2, turn: -24, lean: 40 },
}

/** Outline of each fold shape inside its image: left, top, right, bottom. */
const OUTLINES = [
  [0.03, 0.11, 0.963, 0.98],
  [0.04, 0.133, 0.953, 0.884],
  [0.08, 0.171, 0.91, 0.734],
  [0.142, 0.208, 0.85, 0.751],
  [0.207, 0.237, 0.782, 0.76],
  [0.253, 0.24, 0.74, 0.766],
]

/** Transform that makes a shape with outline `box` fill the outline `goal`. */
function fit(box, goal, width, height) {
  const axis = (i, size) => {
    const scale = (goal[i + 2] - goal[i]) / (box[i + 2] - box[i])
    const middle = (b) => (b[i] + b[i + 2]) / 2 - 0.5
    return [scale, (middle(goal) - scale * middle(box)) * size]
  }
  const [scaleX, x] = axis(0, width)
  const [scaleY, y] = axis(1, height)
  return { scaleX, scaleY, x, y }
}

/** Background pieces: % of the screen, portrait position, angle. */
const DECOR = {
  bean: [52, 16, 88, 9, 20],
  'bean-two': [86, 15, 92, 24, -40],
  leaf: [96, 26, 6, 40, 12],
  drop: [90.5, 37, 93, 47, 6],
  macaron: [42, 68, 10, 58, -18],
  almond: [29, 65, 5, 78, 35],
  cinnamon: [94, 73, 95, 66, 28],
}
const NEAR = {
  peach: [17, 87, 8, 96, -24],
  berry: [29, 101, 40, 103, 0],
  macaron: [93, 93, 98, 94, 14],
  dragonfruit: [94, 2, 100, 3, 40],
}

export function buildFoldStage(root) {
  const q = gsap.utils.selector(root)
  const width = root.clientWidth
  const height = window.innerHeight
  const portrait = width < 768
  const [cup] = q('[data-cup]')
  const [liquid] = q('[data-liquid]')
  const [dipped] = q('[data-dipped]')
  const frames = q('[data-filled-frame], [data-dipped-frame]')
  const [rim] = q('[data-burst-rim]')
  const [burst] = q('[data-burst]')
  const unit = cup.offsetWidth
  const centre = { x: cup.offsetLeft, y: cup.offsetTop }
  const pool = portrait ? 0.24 : 0.27
  const poolY = height * (1 - pool)
  // Everything after the flip happens a little left of the cookie.
  const slide = portrait ? 0 : -0.07 * width
  const pour = centre.x + slide

  // Portrait squeezes the falling column under the copy.
  const spot = ([x, y]) =>
    portrait
      ? { x: width * (0.5 + (x - 68) * 0.036), y: height * (0.44 + y * 0.0042) }
      : { x: (width * x) / 100, y: (height * y) / 100 }

  const step = (n) => q(`[data-step="${n}"], [data-front="${n}"]`)
  const [disc] = q('[data-disc]')
  const items = Object.entries(ITEMS).map(([name, spec]) => ({ el: q(`[data-item="${name}"]`)[0], ...spec }))
  const shadows = q('[data-shadow]')
  const foldLines = q('[data-fold-title] [data-split]')
  const dipLines = q('[data-dip-title] [data-split]')

  gsap.set(q('.fold-step, [data-filled]'), { xPercent: -50, yPercent: -50 })
  gsap.set(q('[data-splash-frame]'), { xPercent: -50, y: poolY + (portrait ? 0.1 : 0.17) * height })
  gsap.set(q('[data-splash]'), { transformOrigin: '50% 92%' })
  gsap.set(q('[data-dipped]'), { xPercent: -50, yPercent: -50 })
  for (const line of [...foldLines, ...dipLines]) {
    gsap.set(line.querySelectorAll('.split-char'), { yPercent: 125, rotation: 9, transformOrigin: '0% 100%' })
  }
  for (const [name, [x, y, px, py, turn]] of Object.entries(DECOR)) {
    gsap.set(q(`[data-decor="${name}"]`), { x: ((portrait ? px : x) / 100) * width, y: ((portrait ? py : y) / 100) * height, xPercent: -50, yPercent: -50, rotation: turn })
  }
  for (const [name, [x, y, px, py, turn]] of Object.entries(NEAR)) {
    gsap.set(q(`[data-near="${name}"]`), { x: ((portrait ? px : x) / 100) * width, y: ((portrait ? py : y) / 100) * height, xPercent: -50, yPercent: -50, rotation: turn })
  }

  const hole = { r: 0 }
  const cut = () => {
    const x = pour
    burst.style.clipPath = burstPolygon(x, poolY, hole.r)
    rim.style.clipPath = burstPolygon(x, poolY, hole.r * 1.004 + (hole.r > 0 ? 3 : 0))
  }

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' }, onUpdate: cut })

  // 1. Headline and small copy.
  foldLines.forEach((line, i) => {
    tl.to(line.querySelectorAll('.split-char'), { yPercent: 0, rotation: 0, duration: 0.9, stagger: 0.09, ease: 'power3.out' }, 0.7 + i * 0.45)
  })
  tl.fromTo(q('[data-fold-fade="eyebrow"]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 1.8)
    .fromTo(q('[data-fold-fade="text"]'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 1.9)

  // 2. The cookie rises curled up, bends open and lands flat. The canvas shows
  // it while it bends; the image itself takes over once both look the same.
  const [sheet] = q('[data-curl]')
  if (sheet.dataset.flat === 'true') {
    gsap.set(step(1), { opacity: 1 })
    gsap.set(sheet, { autoAlpha: 0 })
    tl.fromTo(
      disc,
      { x: unit * 0.12, y: height * 0.55, rotation: 66, scaleY: 0.2 },
      { x: 0, y: 0, rotation: 0, scaleY: 1, duration: 2.6, ease: 'power1.out' },
      1.2,
    )
  } else {
    tl.fromTo(sheet, { '--open': 0 }, { '--open': 1, duration: 2.2 }, 1.55)
      .fromTo(sheet, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.01 }, 1.56)
      // Tall screens leave more room below, so it starts further down there.
      .fromTo(sheet, { y: Math.max(0, height - centre.y - unit * 0.6) }, { y: 0, duration: 0.6, ease: 'power1.out' }, 1.55)
      .set(step(1), { opacity: 1 }, 3.74)
      .set(sheet, { autoAlpha: 0 }, 3.75)
  }
  tl.to(disc, { rotation: 2, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1 }, 3.8)

  // 3. Every piece hangs still, then drops onto the pile one after another,
  // turning to face the viewer and getting closer. Its shadow meets it there.
  items.forEach(({ el, from, flat, heap: mouth, size, turn, lean }, i) => {
    const start = spot(from)
    const mochi = i < 3
    const drop = mochi ? 3.05 + i * 0.12 : 3.45 + (i - 3) * 0.27
    const fall = mochi ? 0.7 : 0.62
    const down = { x: centre.x + flat[0] * unit, y: centre.y + flat[1] * unit }
    const tip = { x: centre.x + mouth[0] * unit, y: centre.y + mouth[1] * unit }
    const far = portrait ? 0.68 : mochi ? 0.88 : 0.84
    gsap.set(el, { width: size * unit, xPercent: -50, yPercent: -50, zIndex: i + 1 })
    tl.fromTo(el, { x: start.x, rotation: turn - (mochi ? 16 : 75), rotationY: lean, scale: far }, { x: down.x, rotation: turn, rotationY: 0, scale: 1, duration: fall, ease: 'sine.inOut' }, drop)
      .fromTo(el, { y: start.y }, { y: down.y, duration: fall, ease: mochi ? 'sine.inOut' : 'power2.in' }, drop)
      .to(el, { x: tip.x, y: tip.y, rotation: turn + 14, scale: 0.8, duration: 1.1, ease: 'sine.inOut' }, 7.52 + (i % 4) * 0.03)
      .to(el, { autoAlpha: 0, duration: 0.3 }, 9.1)

    const shade = shadows[i]
    const spread = size * unit
    gsap.set(shade, { width: spread * 1.15, height: spread * 0.62, xPercent: -50, yPercent: -50 })
    tl.fromTo(shade, { x: down.x, y: down.y + spread * 0.2, scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: fall * 0.55, ease: 'power1.in' }, drop + fall * 0.45)
      .to(shade, { y: centre.y - 0.02 * unit, x: centre.x + flat[0] * unit * 0.6, scale: 0.7, duration: 0.6 }, 7.5)
      .to(shade, { autoAlpha: 0, duration: 0.25 }, 7.9)
  })

  // The front half closes over the pile, holds, and lets go as the pile rises.
  tl.fromTo(q('[data-flap]'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 6.92)
    .to(q('[data-flap]'), { autoAlpha: 0, duration: 0.1 }, 7.52)

  // 4. Flat, lifted, bowl, then an ever taller cup. Two neighbouring shapes stretch
  // to one shared outline, swap there, and the new one relaxes into itself.
  const tall = step(1)[0].offsetHeight
  const folds = [7.3, 7.65, 7.95, 8.25, 8.55, 8.85]
  OUTLINES.slice(1).forEach((shape, i) => {
    const before = OUTLINES[i]
    const shared = shape.map((edge, k) => (edge + before[k]) / 2)
    const swap = (folds[i] + folds[i + 1]) / 2
    const half = (folds[i + 1] - folds[i]) / 2
    tl.to(step(i + 1), { ...fit(before, shared, unit, tall), duration: half }, folds[i])
      .fromTo(step(i + 2), { opacity: 0 }, { opacity: 1, duration: 0.05 }, swap - 0.05)
      .set(step(i + 1), { opacity: 0 }, swap + 0.01)
      .fromTo(step(i + 2), fit(shape, shared, unit, tall), { scaleX: 1, scaleY: 1, x: 0, y: 0, duration: half, immediateRender: false }, swap)
  })

  // 5. Settle into the packed cup, flip it upside down, let it sway.
  const [filled] = q('[data-filled]')
  const lift = -0.084 * unit
  // On phones it hangs lower, clear of the copy.
  const high = portrait ? 0.205 : 0.25
  tl.fromTo(filled, { y: lift }, { opacity: 1, duration: 0.3 }, 9)
    .to(step(6), { opacity: 0, duration: 0.3 }, 9.15)
    .to(filled, { rotation: -100, y: -height * 0.06, scale: 0.97, duration: 0.4, ease: 'power2.in' }, 9.85)
    .to(filled, { rotation: -192, y: -height * 0.17, scale: 0.94, duration: 0.45, ease: 'power2.out' }, 10.25)
    .fromTo(filled, { filter: 'blur(0px)' }, { filter: 'blur(4px)', duration: 0.3, yoyo: true, repeat: 1 }, 9.95)
    .to(filled, { rotation: -176, x: slide * 0.6, y: -height * (high - 0.02), duration: 0.8, ease: 'sine.inOut' }, 10.7)
    .to(filled, { rotation: -183, x: slide, y: -height * high, duration: 0.6, ease: 'sine.inOut' }, 11.5)

  // 6. The pool rises and the foreground sinks behind it.
  tl.fromTo(liquid, { '--level': 0, '--ripple': 0, '--centre': pour / width }, { '--level': pool, duration: 1.5, ease: 'power2.out' }, 10.25)
    .to(q('[data-near="peach"], [data-near="berry"], [data-near="macaron"]'), { y: `+=${height * 0.5}`, duration: 1.3, stagger: 0.08, ease: 'power1.in' }, 9.9)
    .to(q('[data-decor="cinnamon"]'), { y: `+=${height * 0.32}`, duration: 1 }, 10.5)
    .to(q('[data-near="dragonfruit"]'), { x: `-=${width * 0.02}`, y: `+=${height * 0.24}`, duration: 1.6, ease: 'power1.out' }, 9.9)

  // 7. Dunk. The old headline melts, then slides away.
  tl.to(filled, { y: poolY - centre.y + unit * 0.02, duration: 0.65, ease: 'power2.in' }, 12.1)
    .to(filled, { y: poolY - centre.y + unit * 0.5, duration: 0.65 }, 12.75)
    .set(filled, { autoAlpha: 0 }, 13.45)
    .to(foldLines, { '--melt': 1, duration: 0.9 }, 11.7)
    .set(q('[data-fold-title] [data-chars]'), { '--mask': '-1em' }, 11.65)
    .to(q('[data-fold-fade]'), { autoAlpha: 0, duration: 0.6 }, 11.9)
  foldLines.forEach((line, i) => {
    const chars = line.querySelectorAll('.split-char')
    const start = 12.45 + i * 0.25
    tl.to(chars, { scaleY: 0.7, skewX: -10, duration: 0.3, stagger: 0.05, ease: 'power1.out' }, start)
      .to(chars, { scaleY: 1, skewX: 0, rotation: 16, y: -height * 0.05, x: width * 0.02, duration: 0.75, stagger: 0.05, ease: 'power1.in' }, start + 0.32)
      .to(chars, { autoAlpha: 0, duration: 0.5, stagger: 0.05 }, start + 0.6)
  })

  // 8. Crown splash, and the colour bursts out of it.
  tl.to(liquid, { '--ripple': 1, duration: 0.5 }, 12.6)
    .fromTo(q('[data-splash="1"]'), { opacity: 0, scaleX: 0.45, scaleY: 0.1 }, { opacity: 1, scaleX: 0.72, scaleY: 0.9, duration: 0.5, ease: 'power2.out' }, 12.65)
    .to(q('[data-splash="1"]'), { opacity: 0, scaleX: 0.95, scaleY: 1.3, duration: 0.25 }, 13.1)
    .fromTo(q('[data-splash="2"]'), { opacity: 0, scaleX: 0.72, scaleY: 0.5 }, { opacity: 1, duration: 0.18 }, 13.02)
    .to(q('[data-splash="2"]'), { scaleX: 1, scaleY: 1.06, duration: 0.6, ease: 'power3.out' }, 13.02)
    .set([rim, burst], { autoAlpha: 1 }, 12.95)
    .fromTo(hole, { r: 0 }, { r: Math.hypot(width, height) * 1.25, duration: 1, ease: 'power2.in' }, 12.95)
    .to(q('[data-decor]'), { autoAlpha: 0, x: `-=${width * 0.05}`, duration: 0.7 }, 13)
    .to(q('[data-near="dragonfruit"]'), { autoAlpha: 0, duration: 0.5 }, 13)

  // 9. The finished cookie tumbles up inside the crown: tip first, then flat
  // across it, then upright, while the crown tears and falls back.
  const drop = poolY - dipped.offsetTop
  const across = pour - dipped.offsetLeft
  tl.set(dipped, { autoAlpha: 1 }, 13.95)
    .fromTo(dipped, { x: across + width * 0.02, y: drop + height * 0.02, rotation: 128, scale: 0.86 }, { x: across, y: drop - height * 0.17, rotation: 88, duration: 0.5, ease: 'power1.out' }, 13.95)
    .to(dipped, { x: across * 0.55, y: drop * 0.32, rotation: 46, scale: 0.94, duration: 0.45, ease: 'power1.in' }, 14.45)
    .to(dipped, { x: 0, y: 0, rotation: 9, scale: 1, duration: 1.4, ease: 'power3.out' }, 14.9)
    .fromTo(dipped, { filter: 'blur(5px)' }, { filter: 'blur(0px)', duration: 0.5 }, 14.5)
    .to(q('[data-splash="2"]'), { opacity: 0, scaleY: 0.72, scaleX: 1.04, duration: 0.45, ease: 'power1.in' }, 14.75)
    .fromTo(q('[data-splash="3"]'), { opacity: 0, scaleX: 0.92, scaleY: 1.3 }, { opacity: 1, duration: 0.25 }, 14.85)
    .to(q('[data-splash="3"]'), { scaleX: 1.1, scaleY: 0.5, duration: 1.2 }, 15)
    .to(q('[data-splash="3"]'), { scaleY: 0.2, y: height * 0.36, duration: 0.8, ease: 'power1.in' }, 15.9)
    .set(q('[data-splash="3"]'), { opacity: 0 }, 16.7)
    .to(liquid, { '--level': -0.06, '--ripple': 0.25, duration: 1.4, ease: 'power1.in' }, 15.3)

  // Both cups stand inside the crown, so they end where the pool begins.
  const floor = `inset(-50% -50% ${(height * (pool - 0.05)).toFixed(0)}px -50%)`
  tl.set(frames, { clipPath: floor, zIndex: 27 }, 12.3).set(frames, { clipPath: 'none' }, 15.3)

  q('[data-chip]').forEach((chip, i) => {
    const angle = -Math.PI * (0.04 + 0.92 * noise(i + 3))
    const reach = 0.3 + noise(i + 17) * 0.9
    const x = pour + Math.cos(angle) * reach * width * 0.72
    const y = poolY + Math.sin(angle) * reach * height * 0.95
    tl.fromTo(chip, { x: pour, y: poolY, scale: 0, rotation: 0, autoAlpha: 0 }, { x, y, scale: 1, autoAlpha: 1, rotation: 400 * noise(i), duration: 1.5, ease: 'expo.out' }, 13.15 + noise(i + 70) * 0.9)
      .to(chip, { y: y + height * (0.06 + 0.16 * noise(i + 28)), rotation: '+=120', duration: 4.4 }, 15.55)
  })

  // 10. Finale copy rises clean, then the coat runs up and starts to drip.
  dipLines.forEach((line, i) => {
    const start = 15.25 + i * 0.55
    tl.to(line.querySelectorAll('.split-char'), { yPercent: 0, rotation: 0, duration: 0.9, stagger: 0.1, ease: 'power2.out' }, start)
      .set(line.querySelector('[data-chars]'), { '--mask': '-1em' }, start + 1)
      .fromTo(line, { '--melt': 0 }, { '--melt': 1, duration: 1.3, ease: 'power1.out' }, start + 1)
  })
  tl.fromTo(q('[data-dip-fade="eyebrow"]'), { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 16.7)
    .fromTo(q('[data-dip-fade="text"]'), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 16.7)
    .fromTo(q('[data-dip-fade="cta"]'), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8 }, 16.7)
    .to({}, { duration: 0.01 }, 19.99)

  scrubStage(tl, { trigger: root, start: 'top 45%', end: 'bottom bottom' }, [
    { from: 0, show: 6.9 },
    { from: 8, show: 9.6 },
    { from: 13, show: 19 },
  ])
  cut()
}
