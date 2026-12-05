"use client"

import { useRef } from "react"
import {
  EyeIcon,
  FileTextIcon,
  ShieldCheckIcon,
  TerminalIcon,
} from "lucide-react"

import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { workflow } from "@/lib/data"

/**
 * How code gets written. The four steps run as a loop: once the section is on screen,
 * the active step cycles like a process that keeps going until the tests pass.
 */
const stepIcons = [FileTextIcon, TerminalIcon, ShieldCheckIcon, EyeIcon]

export function Workflow() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const steps = gsap.utils.toArray<HTMLElement>(".wf-step")
      const label = root.current?.querySelector<HTMLElement>(".wf-iter")
      if (prefersReducedMotion()) {
        steps.forEach((el) => (el.dataset.state = "active"))
        return
      }

      gsap.from(steps, {
        y: 24,
        autoAlpha: 0,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".wf-grid", start: "top 85%" },
      })

      let i = 0
      let iteration = 1
      const set = () => {
        steps.forEach(
          (el, k) => (el.dataset.state = k === i ? "active" : "idle")
        )
      }
      set()
      const tick = () => {
        i = (i + 1) % steps.length
        if (i === 0) {
          iteration += 1
          if (label) label.textContent = String(iteration).padStart(3, "0")
        }
        set()
      }
      const loop = gsap
        .timeline({ repeat: -1, paused: true })
        .call(tick, [], 1.6)

      gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
          end: "bottom 30%",
          onToggle: (self) => (self.isActive ? loop.resume() : loop.pause()),
        },
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="ai"
      className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32"
    >
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            § 03 · How I work
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-[0.95] tracking-tight text-balance md:text-7xl">
            Claude Code writes the code.{" "}
            <em className="text-primary">I own what ships.</em>
          </h2>
        </div>
        <p className="max-w-md text-muted-foreground md:col-span-5">
          AI is the main driver of my day-to-day coding. That frees my time for
          the parts it shouldn&apos;t decide alone: the contract, the failure
          modes, and whether a change is safe to put in front of real money.
        </p>
      </div>

      <div className="mt-16 flex items-center justify-between gap-4 border-t border-border pt-4 font-mono text-[11px] text-muted-foreground">
        <span>while (!shipped) {"{ … }"}</span>
        <span>
          iteration{" "}
          <span className="wf-iter text-foreground tabular-nums">001</span>
        </span>
      </div>

      <ol className="wf-grid mt-4 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {workflow.map((w, i) => {
          const StepIcon = stepIcons[i]
          return (
            <li
              key={w.step}
              data-state="idle"
              className="wf-step group flex flex-col gap-10 bg-background p-6 transition-colors duration-500 data-[state=active]:bg-muted/60 md:p-8"
            >
              <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors duration-500 group-data-[state=active]:border-primary group-data-[state=active]:bg-primary group-data-[state=active]:text-primary-foreground">
                  <StepIcon className="size-4.5" />
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-4xl leading-none transition-colors duration-500 group-data-[state=active]:text-primary group-data-[state=active]:italic">
                  {w.step}
                </h3>
                <p className="text-sm text-muted-foreground">{w.body}</p>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
