import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { dripPath, noise, waveAt, wavePath } from '../../../hooks/stageMath.js'
import { scrubStage } from '../../../hooks/useScrollStage.js'

/** Layer centres as a share of the food unit: [closed, open, sway x, tilt]. */
const LAYERS = {
  top: [-0.34, -0.5, 0.0, -5],
  cream: [-0.21, -0.315, 0.012, 3],
  berries: [-0.14, -0.185, -0.01, -2],
  curd: [-0.05, -0.045, 0.008, 2],
  middle: [-0.01, 0.035, 0.004, 1],
  peach: [0.12, 0.22, -0.014, -3],
  base: [0.24, 0.405, 0.004, 2],
}

/** Thrown pieces: resting place in % of the screen, then in portrait. */
const BITS = {
  peach: [45, 21, 12, 47, -30],
  'berry-one': [40, 28, 8, 62, 0],
  bean: [88, 17, 90, 46, 25],
  leaf: [88, 31, 92, 60, 15],
  star: [92, 47, 88, 86, -20],
  almond: [85, 53, 10, 78, 30],
  drop: [37, 88, 16, 91, 70],
  'berry-two': [44.5, 76, 83, 74, 0],
}

export function buildStackStage(root) {
  const q = gsap.utils.selector(root)
  const width = root.clientWidth
  const height = window.innerHeight
  const portrait = width < 768
  const [ribbon] = q('[data-ribbon]')
  const [stage] = q('[data-stage]')
  const [stack] = q('[data-stack]')
  const [medallion] = q('[data-medallion]')
  const [copy] = q('[data-stack-copy]')
  const unit = stack.offsetWidth
  const centre = { x: stack.offsetLeft, y: stack.offsetTop }

  const ribbonDepth = 40
  q('[data-ribbon-shape] path').forEach((path) =>
    path.setAttribute('d', wavePath(width, ribbonDepth).replace(/V[\d.]+H0Z/, `V${height * 1.4}H0Z`)),
  )
  const [dripShape] = q('[data-drips] path')
  const drip = { grow: 0 }
  const drawDrips = () => dripShape.setAttribute('d', dripPath(width, height * 0.13, drip.grow))
  drawDrips()

  // The dark copy of the title only shows where the ribbon is behind it.
  const stageBox = stage.getBoundingClientRect()
  const inverse = q('[data-chars="inverse"]').map((el) => {
    const box = el.parentElement.getBoundingClientRect()
    return { el, x: box.left - stageBox.left, y: box.top - stageBox.top, w: box.width, h: box.height }
  })
  const tint = () => {
    const edge = gsap.getProperty(ribbon, 'y') - gsap.getProperty(copy, 'y')
    for (const { el, x, y, w, h } of inverse) {
      const line = Array.from({ length: 17 }, (_, i) => {
        const px = -0.1 * w + (i / 16) * w * 1.2
        const py = Math.min(h * 1.02, edge + waveAt((x + px) / width, width) - y)
        return `${px.toFixed(1)}px ${py.toFixed(1)}px`
      })
      el.style.clipPath = `polygon(${line.join(',')},110% 102%,-10% 102%)`
    }
  }

  // Beside the stack, the ribbon comes to rest across the last heading line.
  const last = inverse.at(-1)
  const crossing = (last.y + last.h / 2) / height
  const ribbonAt = portrait ? [0.86, 0.8, 0.77, 0.7] : [0.83, 0.745, 0.715, Math.min(0.7, crossing)]
  const titleLines = q('[data-stack-title] [data-split]')
  const heroLines = q('[data-hero-title] [data-split]')

  gsap.set(ribbon, { y: height * ribbonAt[0] })
  gsap.set(stack, { yPercent: 0 })
  gsap.set(q('[data-swash]'), { xPercent: -50, yPercent: -50 })
  gsap.set(q('[data-swash] path'), { strokeDashoffset: 1.05 })
  gsap.set(q('[data-swash]'), { autoAlpha: 0 })
  gsap.set(medallion, { x: width * 0.875 - medallion.offsetWidth / 2, y: height * 0.975 })
  for (const line of titleLines) {
    gsap.set(line.querySelectorAll('.split-char'), { yPercent: 125, rotation: 9, transformOrigin: '0% 100%' })
  }

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' }, onUpdate: tint })

  // 1. The food cracks open and both halves are flung away in a blur.
  const left = q('[data-hero-half="left"]')
  const right = q('[data-hero-half="right"]')
  tl.to(q('[data-hero-fade="early"]'), { autoAlpha: 0, duration: 0.2 }, 0.05)
    .to(q('[data-seal]'), { scale: 0, duration: 0.35, ease: 'power2.in' }, 0.15)
    .to(left, { rotation: -6, x: -unit * 0.06, y: unit * 0.01, duration: 0.4, ease: 'power2.out' }, 0.15)
    .to(right, { rotation: 7, x: unit * 0.16, y: unit * 0.03, duration: 0.4, ease: 'power2.out' }, 0.15)
    .to(left, { rotation: 38, x: unit * 0.16, y: -height * 1.05, duration: 0.75, ease: 'power1.in' }, 0.5)
    .to(right, { rotation: 62, x: width * 0.6 + unit * (portrait ? 0.9 : 0.15), y: height * 0.2, duration: 0.6, ease: 'power1.in' }, 0.5)
    .fromTo([left, right], { filter: 'blur(0px)' }, { filter: 'blur(5px)', duration: 0.3 }, 0.55)

  // 2. The stack is already behind it, squeezed, and pulls apart.
  tl.set(stack, { autoAlpha: 1 }, 0.17)
    .fromTo(q('[data-stack-tilt]'), { scale: 0.74, rotation: -8 }, { scale: 1, rotation: 0, duration: 1.5, ease: 'back.out(1.3)' }, 0.3)
    .fromTo(stack, { x: unit * 0.13 }, { x: 0, duration: 9, ease: 'power1.out' }, 0.8)
  for (const [name, [closed, open, x, tilt]] of Object.entries(LAYERS)) {
    const layer = q(`[data-layer="${name}"]`)
    gsap.set(layer, { yPercent: -50, xPercent: -50 })
    tl.fromTo(layer, { y: closed * unit, rotation: tilt * 1.4 }, { y: open * unit, x: x * unit, rotation: tilt * 0.3, duration: 1.6, ease: 'back.out(1.5)' }, 0.6)
      .to(layer, { y: open * unit * 1.035, rotation: -tilt * 0.35, x: -x * unit, duration: 7.4 }, 2.3)
  }

  for (const [name, [x, y, px, py, turn]] of Object.entries(BITS)) {
    const goal = portrait ? [px, py] : [x, y]
    const end = { x: (goal[0] / 100) * width, y: (goal[1] / 100) * height }
    const bit = q(`[data-bit="${name}"]`)
    tl.fromTo(
      bit,
      { x: centre.x, y: centre.y, xPercent: -50, yPercent: -50, scale: 0, rotation: turn - 160 },
      { x: end.x, y: end.y, scale: 1, rotation: turn, duration: 1.5, ease: 'power3.out' },
      0.8,
    ).to(bit, { x: end.x + (end.x - centre.x) * 0.07, y: end.y + (end.y - centre.y) * 0.05, rotation: turn + 26, duration: 7.4 }, 2.35)
  }

  q('[data-crumb]').forEach((crumb, i) => {
    const angle = noise(i + 31) * Math.PI * 2
    const reach = 0.35 + noise(i + 63) * 0.75
    const end = { x: centre.x + Math.cos(angle) * reach * unit, y: centre.y + unit * 0.12 + Math.sin(angle) * reach * unit * 0.72 }
    tl.fromTo(
      crumb,
      { x: centre.x, y: centre.y, scale: 0, rotation: 0 },
      { x: end.x, y: end.y, scale: 1, rotation: 320 * noise(i + 12), duration: 1.3 + noise(i) * 0.6, ease: 'expo.out' },
      0.95,
    ).to(crumb, { y: end.y + unit * (0.05 + 0.1 * noise(i + 44)), rotation: '+=140', duration: 7 }, 2.95)
  })

  // 3. One fast brush sweep around the stack that tears apart as it goes.
  tl.set(q('[data-swash]'), { autoAlpha: 1 }, 0.75)
    .to(q('[data-swash="back"] path'), { strokeDashoffset: 0, duration: 0.35, stagger: 0.02 }, 0.75)
    .to(q('[data-swash="front"] path'), { strokeDashoffset: 0, duration: 0.4, stagger: 0.025 }, 0.95)
    .to(q('[data-swash="back"] path'), { strokeDashoffset: -1.1, duration: 0.45, stagger: 0.035 }, 1.15)
    .to(q('[data-swash="front"] path'), { strokeDashoffset: -1.1, duration: 0.6, stagger: 0.05 }, 1.4)
    .to(q('[data-swash]'), { autoAlpha: 0, duration: 0.35 }, 1.85)

  // 4. Hero copy lets go: small text first, then line by line, left to right.
  tl.to(q('[data-hero-fade=""]'), { autoAlpha: 0, y: -height * 0.02, duration: 0.75 }, 0.7)
    .to(q('[data-marquee]'), { autoAlpha: 0, y: -height * 0.05, duration: 0.8 }, 0.7)
  heroLines.forEach((line, i) => {
    const chars = line.querySelectorAll('[data-chars="main"] .split-char')
    const start = 0.75 + i * 0.36
    tl.set(line.querySelector('[data-chars]'), { '--mask': '-1em' }, 0.6)
      .to(line, { y: -height * 0.1, duration: 1.3, ease: 'power1.in' }, start)
      .to(chars, { rotation: 16, y: -height * 0.02, duration: 0.9, stagger: 0.09, ease: 'power1.in' }, start)
      .to(chars, { autoAlpha: 0, duration: 0.6, stagger: 0.09 }, start + 0.35)
  })

  // 5. Ribbon, copy and medallion rise together for the rest of the chapter.
  const follow = portrait ? 0.4 : 1
  const above = (n) => (ribbonAt[n] - ribbonAt[3]) * height * follow
  gsap.set(copy, { y: above(1) })
  tl.to(ribbon, { y: height * ribbonAt[1], duration: 1.6, ease: 'sine.inOut' }, 0.6)
    .to(ribbon, { y: height * ribbonAt[2], duration: 3 }, 2.2)
    .to(copy, { y: above(2), duration: 3 }, 2.2)
    .to(ribbon, { y: height * ribbonAt[3], duration: 4.6, ease: 'sine.out' }, 5.2)
    .to(copy, { y: 0, duration: 4.6, ease: 'sine.out' }, 5.2)
    .to(medallion, { y: height * 0.98 - medallion.offsetHeight / 2, duration: 8.8, ease: 'power1.out' }, 0.7)
    .to(q('[data-medallion-rim]'), { rotation: 90, svgOrigin: '100 100', duration: 10 }, 0)
    .fromTo(q('[data-medallion-fill]'), { y: 90, x: 0 }, { y: 22, x: 40, duration: 8 }, 2)
    .fromTo(q('[data-medallion-food]'), { y: 34 }, { y: -4, duration: 8 }, 2)

  // 6. The new headline climbs out of its mask letter by letter, one line
  // after the other, and only then the small copy fades up.
  titleLines.forEach((line, i) => {
    for (const layer of line.querySelectorAll('[data-chars]')) {
      const chars = layer.querySelectorAll('.split-char')
      const spread = { amount: Math.min(2.1, chars.length * 0.4) }
      tl.to(chars, { yPercent: 0, rotation: 0, duration: 1.7, stagger: spread, ease: 'power2.out' }, 2 + i * 2.7)
    }
  })
  tl.fromTo(q('[data-stack-fade="eyebrow"]'), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 1.3 }, 7.1)
    .fromTo(q('[data-stack-fade="text"]'), { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1.6 }, 6.4)
    .fromTo(q('[data-stack-fade="cta"]'), { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.7 }, 6)
    .to({}, { duration: 0.01 }, 9.99)

  scrubStage(
    tl,
    { trigger: root, start: 'top top', end: () => `+=${root.offsetHeight - stage.offsetHeight}` },
    [
      { from: 0, show: 0 },
      { from: 2, show: 9.6 },
    ],
  )
  tint()

  // 7. Once unpinned, the ribbon drips over the next chapter and the copy
  // fades before it can run underneath the fixed header.
  const blocks = [...copy.children]
  ScrollTrigger.create({
    trigger: stage,
    start: 'bottom bottom+=2',
    endTrigger: root,
    end: 'bottom top',
    onUpdate: ({ progress }) => {
      drip.grow = Math.min(1, progress * 1.6)
      drawDrips()
      const room = portrait ? 84 : 56
      for (const el of blocks) {
        const { top } = el.getBoundingClientRect()
        el.style.filter = top > room * 2 ? '' : `opacity(${gsap.utils.clamp(0, 1, (top - room * 0.6) / room)})`
      }
    },
  })
}
