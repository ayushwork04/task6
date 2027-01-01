import { useRef } from 'react'
import { useScrollStage } from '../../../hooks/useScrollStage.js'
import SectionEdge from '../../ui/SectionEdge.jsx'
import SplitLine from '../../ui/SplitLine.jsx'
import { buildReveal } from './flowTimeline.js'

const itemClass = 'question group border-b-2 border-ink/15'
const summaryClass =
  'flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(1.35rem,2vw,2.3rem)] leading-tight transition-colors hover:text-accent-strong [&::-webkit-details-marker]:hidden'
const answerClass = 'max-w-[34em] pb-7 text-copy font-medium text-pretty text-ink-muted'

/** Glaze drop that turns over while its answer is open. */
function Mark() {
  return (
    <svg
      viewBox="0 0 12 18"
      aria-hidden="true"
      className="h-7 w-5 shrink-0 fill-accent-strong transition-transform duration-500 group-open:rotate-180"
    >
      <path d="M6 0c1 5 6 7 6 12a6 6 0 0 1-12 0C0 7 5 5 6 0z" />
    </svg>
  )
}

/** Sample answers. Confirm the allergy wording before using it for real. */
export default function QuestionsSection() {
  const root = useRef(null)
  useScrollStage(root, buildReveal)

  return (
    <section
      ref={root}
      data-page-id="home"
      data-section-id="home-questions"
      aria-labelledby="questions-title"
      className="relative overflow-x-clip bg-surface pt-24 pb-28 text-ink md:pt-[8vw] md:pb-[9vw]"
    >
      <SectionEdge className="fill-surface" />
      <div className="grid gap-12 px-6 md:grid-cols-[1fr_1.35fr] md:gap-[6vw] md:px-[8.9vw]">
        <div>
          <p data-editable="home-questions-eyebrow" className="font-accent text-eyebrow italic text-accent-strong">
            Before you ask
          </p>
          {/* Tight length budget: about 6 characters per line. */}
          <h2
            id="questions-title"
            data-rise=""
            className="font-display text-chapter leading-[1.03] [&_.is-accent]:text-accent-strong"
          >
            <SplitLine>
              <span data-editable="home-questions-title-line-1">GOOD</span>
            </SplitLine>{' '}
            <SplitLine>
              <span data-editable="home-questions-title-line-2">TO ASK.</span>
            </SplitLine>
          </h2>
        </div>
        <div className="border-t-2 border-ink/15">
          <details name="questions" className={itemClass}>
            <summary className={summaryClass}>
              <span data-editable="home-questions-wait-question">How long does a soufflé stack take?</span>
              <Mark />
            </summary>
            <p data-editable="home-questions-wait-answer" className={answerClass}>
              About twenty minutes. We whip the egg whites after you order, so it is worth sitting down with a coffee.
            </p>
          </details>
          <details name="questions" className={itemClass}>
            <summary className={summaryClass}>
              <span data-editable="home-questions-ahead-question">Can I order online?</span>
              <Mark />
            </summary>
            <p data-editable="home-questions-ahead-answer" className={answerClass}>
              Not yet. Fill the bag on this page, show it at the counter and we will start from there.
            </p>
          </details>
          <details name="questions" className={itemClass}>
            <summary className={summaryClass}>
              <span data-editable="home-questions-allergens-question">What about allergies?</span>
              <Mark />
            </summary>
            <p data-editable="home-questions-allergens-answer" className={answerClass}>
              Tell us before you order. One small kitchen handles wheat, egg, milk and nuts, so we cannot promise any item is free of them.
            </p>
          </details>
          <details name="questions" className={itemClass}>
            <summary className={summaryClass}>
              <span data-editable="home-questions-book-question">Do I need to book a table?</span>
              <Mark />
            </summary>
            <p data-editable="home-questions-book-answer" className={answerClass}>
              No, just walk in. For more than six people, call first and we will push some tables together.
            </p>
          </details>
          <details name="questions" className={itemClass}>
            <summary className={summaryClass}>
              <span data-editable="home-questions-glaze-question">Can I skip the matcha?</span>
              <Mark />
            </summary>
            <p data-editable="home-questions-glaze-answer" className={answerClass}>
              Of course. Ask for your cookie cup undipped and it comes with everything else still inside.
            </p>
          </details>
        </div>
      </div>
    </section>
  )
}
