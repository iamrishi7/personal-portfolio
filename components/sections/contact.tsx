"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon } from "lucide-react"

import { GithubMark, LinkedinMark } from "@/components/brand-icons"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap"
import { profile } from "@/lib/data"

function LocalTime() {
  const [now, setNow] = useState<string | null>(null)
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: profile.timezone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    const tick = () => setNow(fmt.format(new Date()))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{now ?? "--:--:--"}</span>
}

const socialIcons: Record<string, React.ElementType> = {
  GitHub: GithubMark,
  LinkedIn: LinkedinMark,
  Email: MailIcon,
}

function CopyEmail() {
  const [copied, setCopied] = useState(false)
  return (
    <Button
      variant="outline"
      size="lg"
      className="rounded-full"
      onClick={async () => {
        await navigator.clipboard.writeText(profile.email)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }}
    >
      {copied ? (
        <CheckIcon data-icon="inline-start" />
      ) : (
        <CopyIcon data-icon="inline-start" />
      )}
      {copied ? "Copied" : "Copy email"}
    </Button>
  )
}

export function Contact() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const split = SplitText.create(".contact-title", {
        type: "lines",
        mask: "lines",
      })
      gsap.from(split.lines, {
        yPercent: 105,
        duration: 1.2,
        ease: "expo.out",
        stagger: 0.1,
        scrollTrigger: { trigger: ".contact-title", start: "top 85%" },
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} id="contact" className="relative bg-muted">
      <div className="mx-auto max-w-7xl px-5 pt-24 pb-10 md:px-10 md:pt-32">
        <p className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
          § 05 · Contact
        </p>

        <h2 className="contact-title mt-6 font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] tracking-tight text-balance">
          Got money moving through it?{" "}
          <em className="text-primary">Let&apos;s talk.</em>
        </h2>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 text-2xl text-foreground md:text-4xl"
          >
            <span className="bg-linear-to-r from-primary to-primary bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out group-hover:bg-[length:100%_2px]">
              {profile.email}
            </span>
            <ArrowUpRightIcon className="size-7 text-primary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 md:size-9" />
          </a>
          <CopyEmail />
        </div>

        <ul className="mt-20 grid border-t border-border md:grid-cols-3">
          {profile.socials.map((s) => {
            const SocialIcon = socialIcons[s.label]
            return (
              <li
                key={s.label}
                className="border-b border-border md:border-b-0 md:px-6 md:not-last:border-r md:first:pl-0 md:last:pr-0"
              >
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-6"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <SocialIcon className="size-4.5" />
                    </span>
                    <span className="flex min-w-0 flex-col gap-1">
                      <span className="font-display text-3xl leading-none transition-colors group-hover:text-primary">
                        {s.label}
                      </span>
                      <span className="truncate font-mono text-xs text-muted-foreground">
                        {s.handle}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRightIcon className="size-5 shrink-0 text-muted-foreground transition-[translate,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </a>
              </li>
            )
          })}
        </ul>

        <Separator className="mt-24" />

        <footer className="flex flex-col gap-3 pt-6 font-mono text-[11px] text-muted-foreground md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>
            Delhi <LocalTime /> IST
          </span>
          <span>
            Press{" "}
            <kbd className="rounded border border-border px-1.5 py-0.5 text-foreground">
              D
            </kbd>{" "}
            for the other light
          </span>
        </footer>
      </div>
    </section>
  )
}
