import { gsap } from 'gsap'

/**
 * Motion for the sections after the pinned story, tied to the scroll like the
 * rest of the page. Everything is laid out and readable without it:
 * [data-rise] headings climb letter by letter, [data-card] blocks tilt into
 * place, [data-drift] pictures float past a little slower, [data-pour] fills.
 */
export function buildReveal(root) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const q = gsap.utils.selector(root)
  const scrub = (trigger, start, end) => ({ trigger, start, end, scrub: 0.7 })

  q('[data-rise]').forEach((title) => {
    gsap.fromTo(
      title.querySelectorAll('.split-char'),
      { yPercent: 125, rotation: 9, transformOrigin: '0% 100%' },
      { yPercent: 0, rotation: 0, stagger: 0.09, duration: 0.9, ease: 'power3.out', scrollTrigger: scrub(title, 'top 92%', 'top 48%') },
    )
  })
  q('[data-card]').forEach((card, i) => {
    gsap.fromTo(
      card,
      { y: 110, rotation: i % 2 ? 3.5 : -3.5 },
      { y: 0, rotation: 0, ease: 'power2.out', scrollTrigger: scrub(card, 'top 108%', 'top 66%') },
    )
  })
  q('[data-drift]').forEach((picture, i) => {
    gsap.fromTo(
      picture,
      { yPercent: 12, rotation: i % 2 ? -9 : 9 },
      { yPercent: -7, rotation: i % 2 ? 3 : -3, ease: 'none', scrollTrigger: scrub(picture, 'top bottom', 'bottom top') },
    )
  })
  q('[data-pour]').forEach((pour) => {
    gsap.fromTo(pour, { '--pour': 0 }, { '--pour': 1, ease: 'none', scrollTrigger: scrub(pour, 'top 72%', 'bottom 62%') })
  })
}
