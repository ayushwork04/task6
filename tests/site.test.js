import assert from 'node:assert/strict'
import { after, before, describe, test } from 'node:test'
import { goTo, openSite } from './helpers.js'

const chapters = ['top', 'stack', 'fold', 'order', 'menu', 'steps-title', 'box-title', 'visit', 'questions-title']
const sizes = { mobile: [390, 844], tablet: [820, 1180], desktop: [1440, 810] }
let site

before(async () => {
  site = await openSite()
})
after(() => site.close())

describe('rendered page', { concurrency: 3 }, () => {
  for (const [name, [width, height]] of Object.entries(sizes)) {
    test(`${name}: assets, markers and layout`, async () => {
      const page = await site.page({ viewport: { width, height }, hasTouch: name !== 'desktop' })
      for (const id of chapters) {
        await goTo(page, id)
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)
        assert.ok(overflow <= 0, `${id} overflows by ${overflow}px`)
      }
      const audit = await page.evaluate(() => {
        const ids = [...document.querySelectorAll('[data-editable]')].map((el) => el.dataset.editable)
        const walker = document.createTreeWalker(document.getElementById('root'), NodeFilter.SHOW_TEXT)
        const loose = []
        while (walker.nextNode()) {
          const el = walker.currentNode.parentElement
          const text = walker.currentNode.textContent.trim()
          // Counts, stepper signs and mirrored decoration are not authored copy.
          if (!/\p{L}/u.test(text) || el.closest('[aria-hidden="true"], script, style')) continue
          if (!el.matches('[data-editable]')) loose.push(text)
        }
        const images = [...document.images]
        return {
          repeated: ids.filter((id, i) => ids.indexOf(id) !== i),
          loose,
          broken: images.filter((img) => !img.naturalWidth).map((img) => img.src),
          unmarked: images.filter((img) => !img.dataset.editable && !img.closest('[aria-hidden="true"]')).length,
          orphan: [...document.querySelectorAll('[data-editable]')].filter((el) => !el.closest('[data-section-id]')).length,
        }
      })
      assert.deepEqual(audit, { repeated: [], loose: [], broken: [], unmarked: 0, orphan: 0 })
      assert.deepEqual(page.problems, [])
      await page.context().close()
    })
  }

  test('replaced text and images keep their animation', async () => {
    const page = await site.page()
    const before = await page.evaluate(() => document.querySelectorAll('[data-hero-title] .split-char').length)
    await page.evaluate(() => {
      const set = (id, text) => (document.querySelector(`[data-editable="${id}"]`).textContent = text)
      set('home-hero-title-line-1', 'A MUCH LONGER')
      set('home-stack-title-line-2', 'JIGGLE!')
      set('home-hero-ribbon-1', 'Toasted hazelnut')
      document.querySelector('[data-editable="home-hero-bean-image"]').src = '/images/hero-cookie.webp'
      document.querySelector('[data-editable="home-stack-top-image"]').src = '/images/stack-middle.webp'
    })
    await page.waitForTimeout(600)
    const hero = await page.evaluate(() => ({
      chars: document.querySelectorAll('[data-hero-title] .split-char').length,
      copies: [...document.querySelectorAll('.hero-crack-right img')][0].getAttribute('src'),
      ribbon: document.querySelector('.marquee-track > [aria-hidden]').textContent,
    }))
    assert.ok(hero.chars > before)
    assert.equal(hero.copies, '/images/hero-cookie.webp')
    assert.match(hero.ribbon, /Toasted hazelnut/)

    // A rerender (carousel, bag) and a trip through the page must not undo it.
    await page.getByRole('button', { name: 'Next favourite' }).click()
    await goTo(page, 'order')
    await goTo(page, 'stack')
    const stack = await page.evaluate(() => {
      const line = document.querySelector('[data-editable="home-stack-title-line-2"]')
      const char = line.parentElement.querySelector('.split-char')
      return {
        text: line.textContent,
        overlay: line.parentElement.querySelector('[data-chars="main"]').textContent,
        settled: new DOMMatrix(getComputedStyle(char).transform).m42,
        image: document.querySelector('[data-editable="home-stack-top-image"]').getAttribute('src'),
      }
    })
    assert.equal(stack.text, 'JIGGLE!')
    assert.equal(stack.overlay, 'JIGGLE!')
    assert.ok(Math.abs(stack.settled) < 1)
    assert.equal(stack.image, '/images/stack-middle.webp')
    await goTo(page, 'top')
    const hidden = await page.evaluate(() => {
      const char = document.querySelector('[data-stack-title] .split-char')
      return new DOMMatrix(getComputedStyle(char).transform).m42
    })
    assert.ok(hidden > 20, 'headline did not return below its mask')
    assert.deepEqual(page.problems, [])
    await page.context().close()
  })

  test('the cookie bends open, then its own image takes over', async () => {
    const page = await site.page()
    const at = (time) =>
      page.evaluate(async (t) => {
        const track = document.querySelector('[data-curl]').closest('[data-stage]').parentElement
        const start = track.offsetTop - 0.45 * innerHeight
        const end = track.offsetTop + track.offsetHeight - innerHeight
        window.scrollTo({ top: start + (t / 20) * (end - start), behavior: 'instant' })
        const sheet = document.querySelector('[data-curl]')
        // The scrub eases towards the scroll position; wait until it rests.
        // Counted in drawn frames, so a busy machine cannot look like a rest.
        const pose = () => sheet.style.cssText + document.querySelector('[data-item="macaron"]').style.cssText
        const began = performance.now()
        let frames = 0
        for (let still = 0, last = ''; frames < 900 && (frames < 60 || still < 20); frames += 1) {
          await new Promise(requestAnimationFrame)
          still = pose() === last ? still + 1 : 0
          last = pose()
        }
        return {
          frames,
          waited: Math.round(performance.now() - began),
          flat: sheet.dataset.flat ?? 'false',
          sheet: getComputedStyle(sheet).visibility,
          open: parseFloat(sheet.style.getPropertyValue('--open')),
          image: getComputedStyle(document.querySelector('[data-step="1"]')).opacity,
        }
      }, time)
    const bending = await at(2.7)
    assert.equal(bending.flat, 'false')
    assert.equal(bending.sheet, 'visible', JSON.stringify(bending))
    assert.ok(bending.open > 0.3 && bending.open < 0.8, `open is ${bending.open}`)
    assert.equal(bending.image, '0')
    const landed = await at(5)
    assert.equal(landed.sheet, 'hidden')
    assert.equal(landed.image, '1')
    assert.deepEqual(page.problems, [])
    await page.context().close()
  })

  test('palette changes reach components, SVG and overlays', async () => {
    const page = await site.page()
    const read = () =>
      page.evaluate(() => ({
        ribbon: getComputedStyle(document.querySelector('[data-ribbon-shape] path')).fill,
        drips: getComputedStyle(document.querySelector('[data-drips] path')).fill,
        badge: getComputedStyle(document.querySelector('header button span:last-child')).backgroundColor,
        coat: getComputedStyle(document.querySelector('[data-dip-title] .split-char > :last-child')).color,
      }))
    await page.evaluate(() => {
      const root = document.documentElement.style
      for (const name of ['surface', 'accent-strong', 'glaze-coat']) root.setProperty(`--color-${name}`, 'rgb(1, 2, 3)')
    })
    await page.waitForTimeout(300)
    assert.deepEqual(new Set(Object.values(await read())), new Set(['rgb(1, 2, 3)']))
    await page.context().close()
  })

  test('reduced motion still shows every chapter', async () => {
    const page = await site.page({ reducedMotion: 'reduce' })
    const targets = { stack: 'home-stack-cta-label', fold: 'home-fold-description', order: 'home-dip-cta-label', menu: 'home-menu-title-line-2', 'steps-title': 'home-steps-title-line-2', visit: 'home-visit-title-line-2' }
    for (const [id, field] of Object.entries(targets)) {
      await goTo(page, id)
      const seen = await page.evaluate((name) => {
        const el = document.querySelector(`[data-editable="${name}"]`)
        const box = el.getBoundingClientRect()
        return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && box.top > 0 && box.bottom < innerHeight
      }, field)
      assert.ok(seen, `${field} is not visible`)
    }
    await page.context().close()
  })

  test('carousel, bag and keyboard focus', async () => {
    const page = await site.page()
    const next = page.getByRole('button', { name: 'Next favourite' })
    await next.click()
    await next.click()
    assert.ok(await next.isDisabled())
    assert.ok(await page.locator('[data-section-id="home-hero"]').getByText('Matcha cookie').isVisible())

    const bag = page.locator('header button')
    await bag.focus()
    await page.keyboard.press('Enter')
    assert.ok(await page.getByText('Nothing in here yet').isVisible())
    await page.keyboard.press('Escape')
    assert.ok(await bag.evaluate((el) => el === document.activeElement), 'focus was not restored')

    await goTo(page, 'order')
    await page.getByRole('button', { name: 'Order a cup' }).click()
    assert.equal(await page.locator('dialog output').nth(1).textContent(), '1')
    assert.match(await bag.textContent(), /1$/)
    await page.context().close()
  })

  test('menu and box fill the bag, questions open one at a time', async () => {
    const page = await site.page()
    await goTo(page, 'menu')
    const latte = page.getByRole('listitem').filter({ hasText: 'Flat white' }).getByRole('button')
    await latte.click()
    await latte.click()
    assert.match(await latte.textContent(), /2$/)
    await goTo(page, 'box-title')
    await page.getByRole('button', { name: 'Add a box' }).click()

    const row = (name) => page.locator('dialog li').filter({ hasText: name })
    assert.match(await page.locator('header button').textContent(), /3$/)
    assert.equal(await row('Flat white').locator('output').textContent(), '2')
    assert.ok(await row('Box of six').isVisible())
    assert.ok(await row('Matcha latte').isHidden())
    // Back to zero: the row stays under the pointer until the bag is closed.
    await row('Box of six').getByRole('button', { name: 'Remove one' }).click()
    assert.ok(await row('Box of six').isVisible())
    await page.getByRole('button', { name: 'Close' }).click()
    await page.locator('header button').click()
    assert.ok(await row('Box of six').isHidden())
    assert.ok(await row('Flat white').isVisible())
    await page.keyboard.press('Escape')

    await goTo(page, 'questions-title')
    await page.getByText('Can I order online?').click()
    await page.getByText('What about allergies?').click()
    assert.ok(await page.getByText('Tell us before you order').isVisible())
    assert.equal(await page.locator('details[open]').count(), 1)
    assert.deepEqual(page.problems, [])
    await page.context().close()
  })

  test('header links land on their chapter', async () => {
    const page = await site.page()
    for (const [label, id] of [['The stack', 'stack'], ['The fold', 'fold'], ['Order', 'order'], ['Menu', 'menu'], ['Visit', 'visit']]) {
      await page.locator('header nav a', { hasText: label }).click()
      // Smooth scrolling needs a moment; fail only if it never arrives.
      await page.waitForFunction(
        (target) => Math.abs(document.getElementById(target).getBoundingClientRect().top) < 3,
        id,
        { timeout: 5000 },
      )
      await page.waitForTimeout(150)
      assert.equal(await page.locator(`header a[href="#${id}"]`).getAttribute('aria-current'), 'true')
    }
    await page.context().close()
  })
})
