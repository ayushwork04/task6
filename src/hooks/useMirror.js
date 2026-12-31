import { useEffect, useRef } from 'react'

/**
 * Keeps decorative copies in step with their one editable original.
 * `sourceRef` wraps the original, the returned ref wraps the copy. The copy
 * never carries editable markers, so identities stay unique on the page.
 */
export function useMirror(sourceRef) {
  const copyRef = useRef(null)

  useEffect(() => {
    const source = sourceRef.current
    const copy = copyRef.current
    if (!source || !copy) return undefined
    const sync = () => {
      const clone = source.cloneNode(true)
      for (const node of clone.querySelectorAll('[data-editable]')) {
        node.removeAttribute('data-editable')
        node.classList.remove('pointer-events-auto')
        if (node.tagName === 'IMG') node.alt = ''
      }
      copy.replaceChildren(...clone.childNodes)
    }
    sync()
    const observer = new MutationObserver(sync)
    observer.observe(source, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['src'],
    })
    return () => observer.disconnect()
  }, [sourceRef])

  return copyRef
}
