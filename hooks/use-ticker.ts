"use client"

import { useEffect, useRef, useState } from "react"

/**
 * Counts up every `ms` while the element is on screen. Stops when it scrolls away,
 * and stays at 0 for people who prefer reduced motion.
 */
export function useTicker<T extends HTMLElement>(ms: number) {
  const ref = useRef<T>(null)
  const [tick, setTick] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let id: ReturnType<typeof setInterval> | undefined
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(id)
      if (entry.isIntersecting) id = setInterval(() => setTick((t) => t + 1), ms)
    })
    io.observe(el)
    return () => {
      clearInterval(id)
      io.disconnect()
    }
  }, [ms])

  return [ref, tick] as const
}
