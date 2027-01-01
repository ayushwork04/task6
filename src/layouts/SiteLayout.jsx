import { useCallback, useMemo, useRef, useState } from 'react'
import BagDialog from '../components/layout/BagDialog.jsx'
import Footer from '../components/layout/Footer.jsx'
import Header from '../components/layout/Header.jsx'
import ProgressRail from '../components/layout/ProgressRail.jsx'
import { BagContext } from '../hooks/useBag.js'
import { useStoryPosition } from '../hooks/useStoryPosition.js'

const EMPTY = { stack: 0, cup: 0, macaron: 0, latte: 0, matcha: 0, cookie: 0, box: 0 }

export default function SiteLayout({ children }) {
  const [counts, setCounts] = useState(EMPTY)
  const dialogRef = useRef(null)
  const { active, tone, past, markerRef } = useStoryPosition()

  const change = useCallback((id, delta) => {
    setCounts((now) => ({ ...now, [id]: Math.max(0, now[id] + delta) }))
  }, [])
  const open = useCallback(() => dialogRef.current?.showModal(), [])
  const bag = useMemo(
    () => ({ counts, total: Object.values(counts).reduce((sum, n) => sum + n, 0), change, open }),
    [counts, change, open],
  )

  return (
    <BagContext value={bag}>
      <Header active={active} tone={tone} solid={past} />
      <ProgressRail tone={tone} hidden={past} markerRef={markerRef} />
      <main>{children}</main>
      <Footer />
      <BagDialog ref={dialogRef} />
    </BagContext>
  )
}
