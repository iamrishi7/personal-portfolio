"use client"

import { useEffect } from "react"
import Lenis from "lenis"

import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap"

/** One Lenis instance driven by GSAP's ticker so ScrollTrigger and smooth scroll stay in sync. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({ lerp: 0.1, anchors: true })
    lenis.on("scroll", ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return <>{children}</>
}
