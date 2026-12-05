"use client"

import { useRef } from "react"
import {
  ArrowUpRightIcon,
  BriefcaseBusinessIcon,
  FileSignatureIcon,
  FlaskConicalIcon,
  HammerIcon,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TechLogo } from "@/components/tech-logo"
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { work } from "@/lib/data"

function kindIcon(kind: string) {
  if (kind.startsWith("In beta")) return FlaskConicalIcon
  if (kind.startsWith("Take-home")) return BriefcaseBusinessIcon
  if (kind.startsWith("Contract")) return FileSignatureIcon
  return HammerIcon
}

export function Work() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from(".work-row", {
        yPercent: 40,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".work-list", start: "top 80%" },
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="work"
      className="mx-auto max-w-7xl px-5 pt-8 pb-24 md:px-10 md:pt-12 md:pb-32"
    >
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
            § 04 · Selected work
          </p>
          <h2 className="mt-4 font-serif text-5xl leading-none tracking-tight md:text-7xl">
            Things I&apos;ve <em className="text-primary">built</em>.
          </h2>
        </div>
        <span className="font-serif text-6xl text-muted-foreground/40 md:text-8xl">
          {String(work.length).padStart(2, "0")}
        </span>
      </div>

      <Accordion
        defaultValue={[work[0].title]}
        className="work-list mt-14 border-t border-border"
      >
        {work.map((item) => {
          const KindIcon = kindIcon(item.kind)
          return (
            <AccordionItem
              key={item.title}
              value={item.title}
              className="work-row border-b border-border"
            >
              <AccordionTrigger className="group/row items-center gap-4 rounded-none py-7 hover:no-underline md:py-9">
                <span className="grid flex-1 items-baseline gap-2 md:grid-cols-12 md:gap-6">
                  <span className="font-mono text-xs text-muted-foreground md:col-span-2">
                    {item.year}
                  </span>
                  <span className="font-serif text-3xl leading-none font-normal transition-[translate,color] duration-500 ease-out group-hover/row:translate-x-2 group-hover/row:text-primary group-aria-expanded/row:text-primary md:col-span-6 md:text-5xl">
                    {item.title}
                  </span>
                  <span className="flex items-center gap-2 text-sm font-normal text-muted-foreground md:col-span-4 md:justify-end">
                    <KindIcon className="size-3.5" />
                    {item.kind}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-9">
                <div className="grid gap-6 md:grid-cols-12">
                  <div className="flex flex-col items-start gap-5 md:col-span-6 md:col-start-3">
                    <p className="text-base leading-relaxed text-pretty text-foreground">
                      {item.body}
                    </p>
                    {item.link && (
                      <Button
                        variant="outline"
                        size="lg"
                        className="rounded-full no-underline!"
                        nativeButton={false}
                        render={
                          <a
                            href={item.link.href}
                            target="_blank"
                            rel="noreferrer"
                          />
                        }
                      >
                        {item.link.label}
                        <ArrowUpRightIcon data-icon="inline-end" />
                      </Button>
                    )}
                  </div>
                  <ul className="flex flex-wrap content-start gap-1.5 md:col-span-4 md:justify-end">
                    {item.tags.map((tag) => (
                      <li key={tag}>
                        <Badge
                          variant="secondary"
                          className="h-6 gap-1.5 px-2.5 font-mono"
                        >
                          <TechLogo name={tag} />
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
          )
        })}
      </Accordion>
    </section>
  )
}
