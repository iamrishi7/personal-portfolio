"use client"

import { useCallback, useRef } from "react"

import { CalendarIcon, CodeXmlIcon, MapPinIcon } from "lucide-react"

import { LedgerField } from "@/components/ledger-field"
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { profile } from "@/lib/data"

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const progress = useRef(0)
  const counter = useRef<HTMLSpanElement>(null)
  const commits = useRef(0)

  const onCommit = useCallback(() => {
    commits.current += 1
    if (counter.current) {
      counter.current.textContent = commits.current
        .toLocaleString("en-IN")
        .padStart(5, "0")
    }
  }, [])

  useGSAP(
    () => {
      gsap.to(progress, {
        current: 1,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })

      if (prefersReducedMotion()) return

      const split = SplitText.create(".hero-name", {
        type: "chars",
        mask: "chars",
      })
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } })
      tl.from(
        split.chars,
        { yPercent: 110, duration: 1.4, stagger: 0.045 },
        0.2
      ).from(
        ".hero-fade",
        { autoAlpha: 0, y: 16, duration: 1, stagger: 0.08 },
        0.7
      )

      gsap.to(".hero-copy", {
        yPercent: -30,
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative h-svh min-h-[640px] overflow-hidden"
    >
      <LedgerField
        progress={progress}
        onCommit={onCommit}
        className="absolute inset-0 [&>canvas]:size-full"
      />

      {/* Paper scrim behind the copy so the name reads cleanly over the field. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_12%_88%,var(--background)_40%,transparent_75%)]" />

      {/* Fade the field into the page so the next section doesn't start with a hard edge. */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />

      <div className="hero-copy pointer-events-none relative mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-10 md:px-10 md:pb-14">
        <div className="hero-fade mb-6 flex items-center gap-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-primary" />
          </span>
          <span>
            Commits observed{" "}
            <span ref={counter} className="text-foreground tabular-nums">
              00000
            </span>
          </span>
        </div>

        <h1 className="hero-name font-serif text-[clamp(4.5rem,17vw,15rem)] leading-[0.82] tracking-[-0.03em] text-foreground">
          Rishi <em className="text-primary">Kumar</em>
        </h1>

        <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end">
          <p className="hero-fade text-lg leading-snug text-balance text-foreground md:col-span-6 md:text-2xl">
            Backend engineer. I build systems that move real money, and I make
            sure they never count it twice.
          </p>
          <dl className="hero-fade grid grid-cols-2 gap-x-8 gap-y-1 font-mono text-xs text-muted-foreground md:col-span-4 md:col-start-9">
            <dt className="flex items-center gap-2">
              <MapPinIcon className="size-3" />
              Based
            </dt>
            <dd className="text-foreground">{profile.location}</dd>
            <dt className="flex items-center gap-2">
              <CodeXmlIcon className="size-3" />
              Focus
            </dt>
            <dd className="text-foreground">Laravel · PHP · Postgres</dd>
            <dt className="flex items-center gap-2">
              <CalendarIcon className="size-3" />
              Shipping since
            </dt>
            <dd className="text-foreground">2022</dd>
          </dl>
        </div>
      </div>
    </section>
  )
}
