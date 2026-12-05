"use client"

import { useRef } from "react"
import {
  CoinsIcon,
  DatabaseZapIcon,
  KeyRoundIcon,
  LockIcon,
  ScrollTextIcon,
  WebhookIcon,
  type LucideIcon,
} from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  AuditDemo,
  LockDemo,
  MigrationDemo,
  MoneyDemo,
  OtpDemo,
  WebhookDemo,
} from "@/components/principle-demos"
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type Tile = {
  icon: LucideIcon
  title: string
  body: string
  demo: React.ComponentType
  span: string
}

const tiles: Tile[] = [
  {
    icon: LockIcon,
    title: "Atomic locks",
    body: "Two debits, one balance. Row locks and strict transactions mean the second one sees the truth.",
    demo: LockDemo,
    span: "sm:col-span-2 lg:col-span-4",
  },
  {
    icon: CoinsIcon,
    title: "Integer money",
    body: "Paise, cents or nanodollars. Never floats.",
    demo: MoneyDemo,
    span: "lg:col-span-2",
  },
  {
    icon: WebhookIcon,
    title: "Idempotent webhooks",
    body: "Duplicate, out of order, or missing: each one is handled.",
    demo: WebhookDemo,
    span: "lg:col-span-2",
  },
  {
    icon: DatabaseZapIcon,
    title: "Zero-downtime migrations",
    body: "Expand, migrate, contract. Backward-compatible on every deploy.",
    demo: MigrationDemo,
    span: "lg:col-span-2",
  },
  {
    icon: KeyRoundIcon,
    title: "2FA / OTP",
    body: "Multi-channel delivery with retries and tracking.",
    demo: OtpDemo,
    span: "lg:col-span-2",
  },
  {
    icon: ScrollTextIcon,
    title: "Audit trails",
    body: "Who did what, and when, recorded on every write.",
    demo: AuditDemo,
    span: "sm:col-span-2 lg:col-span-6",
  },
]

export function Principles() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const split = SplitText.create(".statement", { type: "words" })
      gsap.fromTo(
        split.words,
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".statement",
            start: "top 80%",
            end: "bottom 45%",
            scrub: true,
          },
        }
      )

      gsap.from(".tile", {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".bento", start: "top 85%" },
      })
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="skills"
      className="mx-auto max-w-7xl px-5 pt-24 pb-8 md:px-10 md:pt-32 md:pb-12"
    >
      <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
        § 02 · What I care about
      </p>

      <p className="statement mt-8 max-w-5xl font-display text-4xl leading-[1.08] tracking-tight text-balance md:text-6xl">
        The interesting part of a payment system is everything that happens when{" "}
        <em className="text-primary">two requests arrive at once</em>, a webhook
        shows up twice, or a deploy lands mid-transaction. That is where I spend
        my time.
      </p>

      <div className="bento mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {tiles.map(({ icon: Icon, title, body, demo: Demo, span }, i) => (
          <Card
            key={title}
            className={cn(
              "tile group justify-between gap-8 transition-shadow duration-500 [--card-spacing:--spacing(6)] hover:ring-primary/40",
              span
            )}
          >
            <CardHeader className="grid-cols-[auto_1fr] items-center gap-x-3">
              <span className="row-span-2 flex size-10 items-center justify-center rounded-lg bg-muted text-foreground transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="size-4.5" />
              </span>
              <CardTitle className="flex items-baseline gap-2">
                {title}
                <span className="font-mono text-[10px] font-normal text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </CardTitle>
              <CardDescription>{body}</CardDescription>
            </CardHeader>
            <CardContent>
              <Demo />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
