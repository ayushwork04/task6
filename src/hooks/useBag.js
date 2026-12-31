import { createContext, useContext } from 'react'

/** { counts, total, change(id, delta), open() }, provided by SiteLayout. */
export const BagContext = createContext(null)

export function useBag() {
  return useContext(BagContext)
}
