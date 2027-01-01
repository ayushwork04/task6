# Wobble

One-page, scroll-driven site for a fictional café that serves soufflé pancake stacks and matcha-dipped cookie cups. React, Vite, Tailwind CSS 4 and GSAP ScrollTrigger.

## Commands

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # writes dist/
npm run preview
npm test         # builds, then checks dist/ in Chrome
```

Tests drive the installed Google Chrome. Set `CHROME_PATH` to use another Chromium.

## Route and chapters

There is one route, `/`, with six anchors: `#top` (hero), `#stack`, `#fold`, `#order`, `#menu` and `#visit`.

| Chapter | Content | Motion |
| --- | --- | --- |
| Hero | `sections/home/HeroSection.jsx` | `stackTimeline.js`, played by `StackStage.jsx` |
| The stack | `sections/home/StackSection.jsx` | same pinned stage as the hero |
| The fold | `sections/home/FoldSection.jsx` | `foldTimeline.js`, played by `FoldStage.jsx` |
| The dip | `sections/home/DipSection.jsx` | same pinned stage as the fold |
| Menu | `sections/home/MenuSection.jsx` | `flowTimeline.js` |
| How it happens | `sections/home/StepsSection.jsx` | `flowTimeline.js`, with a stream of glaze that follows the scroll |
| Treat box | `sections/home/BoxSection.jsx` | `flowTimeline.js` |
| Visit | `sections/home/VisitSection.jsx` | `flowTimeline.js` |
| Questions | `sections/home/QuestionsSection.jsx` | `flowTimeline.js` |

Header, footer, bag dialog and progress rail live in `components/layout/`.

## Editing

- **Text:** change the words inside any element with `data-editable`. Animated headings are rebuilt from that text automatically. Headings have a tight length budget, noted next to each one.
- **Colours:** every colour is in the `@theme` block of `src/styles/index.css`. Utilities, SVGs and the WebGL glaze read those variables at runtime.
- **Fonts and type sizes:** the `--font-*` and `--text-*` tokens in the same `@theme` block. Headings use Shrikhand, eyebrows Instrument Serif Italic, everything else Bricolage Grotesque; all three are bundled through Fontsource. Headings are drawn letter by letter with their real kerning (`src/hooks/glyphs.js`).
- **Buttons:** `src/components/ui/ButtonLink.jsx`, with the looks `light`, `dark`, `ink` and `outline`.
- **CSS:** Tailwind utilities do the styling. `src/styles/components.css` holds only what they cannot express: keyframes, split-heading masks, the crack shape and stage geometry.
- **Sample details:** all prices, opening hours, the address, phone, e-mail and the answers under Questions are made up. Replace them, and confirm the allergy wording, before using the site for a real café. Visible contact details and their `tel:`/`mailto:` links are separate, so change both.
- **Bag items:** an item needs its id in `EMPTY` (`SiteLayout.jsx`), a card in `MenuSection.jsx` and a row in `BagDialog.jsx`.

## Images

All food images are original 3D renders made for this project, stored as transparent WebP in `public/images/`. Replacements should be transparent and keep a similar aspect ratio and centring, above all for the six `cup-*` fold shapes and their `-front` versions, which are layered to look like one object. Each `splash-*-front.webp` is the near half of the same splash, drawn over the cup. Copies used by the crack effect and the ribbon follow their original automatically.

Several product images appear more than once (menu, bag, steps, visit). Each place is its own target, so replace them one by one.

The falling toppings are listed in landing order in `ITEMS` (`foldTimeline.js`): where each one hangs, lands and ends up in the cup. `OUTLINES` in the same file holds the outline of the six fold shapes, so update it if you replace a `cup-*` image with a different shape.

The flat cookie arrives curled up and bends open. `src/components/ui/CurlingSheet.jsx` bends the real `cup-1` image on a small WebGL mesh, following the outlines in `src/hooks/curlShapes.js`, so a replaced image bends the same way. Without WebGL, or if the image comes from a site that blocks reading it, the flat image swings in instead.

## Checks

`npm test` covers, on the production build:

- literal, unique page/section/field markers in the source and in the rendered page
- mobile (390), tablet (820) and desktop (1440) widths: every chapter, assets, horizontal overflow, console errors
- replaced headings, ribbon text and images, before and after a rerender and a trip through the page
- the cookie bending open and handing over to its image
- palette changes reaching components, SVG fills and heading drips
- reduced motion, carousel, menu, bag dialog, questions, focus restore and header links

## Known limits

- The bag counts items only. No ordering or payment service is connected, and the dialog says so.
- Image `alt` text and control `aria-label`s are literal in the source but have no attribute-editing marker, because no such contract was supplied.
- With reduced motion, chapters cut between resting states instead of animating.
- Not checked: Safari, Firefox and physical phones.
