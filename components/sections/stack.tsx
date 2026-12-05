"use client"

import { useRef } from "react"

import {
  ContainerIcon,
  DatabaseIcon,
  ListOrderedIcon,
  MonitorSmartphoneIcon,
  ServerIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { TechLogo } from "@/components/tech-logo"
import { gsap, useGSAP } from "@/lib/gsap"
import { layers } from "@/lib/data"

/**
 * The stack as the path of one request. The section pins, a packet travels down the wire,
 * and each layer wakes up as the packet passes through it.
 */
const layerIcons = {
  client: MonitorSmartphoneIcon,
  app: ServerIcon,
  queue: ListOrderedIcon,
  data: DatabaseIcon,
  ops: ContainerIcon,
}

export function Stack() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".layer")
      const counter = root.current?.querySelector<HTMLElement>(".layer-count")
      const n = items.length

      const setActive = (p: number) => {
        const idx = Math.min(n - 1, Math.floor(p * n))
        items.forEach((el, i) => {
          el.dataset.state = i < idx ? "done" : i === idx ? "active" : "idle"
        })
        if (counter) counter.textContent = String(idx + 1).padStart(2, "0")
      }
      setActive(0)

      const mm = gsap.matchMedia()

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: `+=${n * 70}%`,
              pin: true,
              scrub: 0.6,
              onUpdate: (self) => setActive(self.progress),
            },
          })
          tl.fromTo(
            ".wire-fill",
            { scaleY: 0 },
            { scaleY: 1, ease: "none" },
            0
          ).fromTo(".packet", { top: "0%" }, { top: "100%", ease: "none" }, 0)
        }
      )

      mm.add("(max-width: 767px), (prefers-reduced-motion: reduce)", () => {
        items.forEach((el) => (el.dataset.state = "active"))
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="stack" className="relative md:h-svh">
      <div className="mx-auto grid h-full max-w-7xl gap-12 px-5 py-24 md:grid-cols-12 md:items-center md:px-10 md:pt-20 md:pb-6">
        <header className="md:col-span-4">
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            § 01 · Stack
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
            One request, <em className="text-primary">five</em> layers.
          </h2>
          <p className="mt-6 max-w-sm text-muted-foreground">
            Rather than a wall of logos, here is the stack in the order a
            request meets it, and what I make sure of at each stop.
          </p>
          <p className="mt-10 hidden font-mono text-sm text-muted-foreground md:block">
            <span className="layer-count text-foreground">01</span> /{" "}
            {String(layers.length).padStart(2, "0")}
          </p>
        </header>

        <div className="relative md:col-span-8 md:col-start-5">
          {/* The wire */}
          <div className="absolute top-3 bottom-3 left-[6px] hidden w-0.5 bg-border md:block">
            <div className="wire-fill absolute inset-0 origin-top bg-primary" />
            <div className="packet absolute left-1/2 size-3 -translate-1/2 rounded-full bg-primary shadow-[0_0_0_6px_color-mix(in_oklab,var(--primary)_20%,transparent)]" />
          </div>

          <ol className="flex flex-col gap-8 md:gap-6 md:pl-12">
            {layers.map((layer, i) => {
              const LayerIcon = layerIcons[layer.id]
              return (
                <li
                  key={layer.id}
                  data-state="idle"
                  className="layer group grid gap-3 transition-opacity duration-500 data-[state=idle]:opacity-25 md:grid-cols-[3.5rem_1fr]"
                >
                  <span className="pt-2 font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="flex items-center gap-3 font-serif text-3xl leading-none transition-colors duration-500 group-data-[state=active]:text-primary group-data-[state=active]:italic md:text-3xl">
                      <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground not-italic transition-colors duration-500 group-data-[state=active]:border-primary group-data-[state=active]:bg-primary group-data-[state=active]:text-primary-foreground">
                        <LayerIcon className="size-4" />
                      </span>
                      {layer.label}
                    </h3>
                    <p className="max-w-md text-sm text-muted-foreground">
                      {layer.note}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {layer.tools.map((tool) => (
                        <li key={tool}>
                          <Badge
                            variant="outline"
                            className="h-6 gap-1.5 px-2.5 font-mono"
                          >
                            <TechLogo name={tool} />
                            {tool}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
