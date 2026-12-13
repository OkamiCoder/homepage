import { useEffect, useState } from 'react'

/** Tracks which section currently occupies the middle of the viewport. */
export function useScrollSpy(sectionIds: string[]): string {
  const [active, setActive] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
      }
    }
    return () => observer.disconnect()
  }, [sectionIds])

  return active
}
