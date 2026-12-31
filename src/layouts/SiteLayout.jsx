import { useCallback, useMemo, useRef, useState } from 'react'
import BagDialog from '../components/layout/BagDialog.jsx'
import Header from '../components/layout/Header.jsx'
import ProgressRail from '../components/layout/ProgressRail.jsx'
import { BagContext } from '../hooks/useBag.js'
import { useStoryPosition } from '../hooks/useStoryPosition.js'

export default function SiteLayout({ children }) {
  const [counts, setCounts] = useState({ stack: 0, cup: 0 })
  const dialogRef = useRef(null)
  const { active, tone, markerRef } = useStoryPosition()

  const change = useCallback((id, delta) => {
    setCounts((now) => ({ ...now, [id]: Math.max(0, now[id] + delta) }))
  }, [])
  const open = useCallback(() => dialogRef.current?.showModal(), [])
  const bag = useMemo(
    () => ({ counts, total: counts.stack + counts.cup, change, open }),
    [counts, change, open],
  )

  return (
    <BagContext value={bag}>
      <Header active={active} tone={tone} />
      <ProgressRail active={active} tone={tone} markerRef={markerRef} />
      <main>{children}</main>
      <BagDialog ref={dialogRef} />
    </BagContext>
  )
}
