"use client"

import { MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"

const links = [
  { href: "#stack", label: "Stack" },
  { href: "#skills", label: "Craft" },
  { href: "#ai", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
]

export function Nav() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-linear-to-b from-background/90 via-background/60 to-transparent">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a
          href="#top"
          className="font-display text-2xl leading-none text-foreground"
          aria-label="Back to top"
        >
          R<em className="text-primary">k</em>
        </a>

        <nav className="flex items-center gap-1 rounded-full border border-border bg-background/70 p-1 pl-4 backdrop-blur-md">
          <ul className="mr-2 hidden items-center gap-5 font-mono text-[11px] tracking-wider text-muted-foreground uppercase sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="transition-colors hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            variant="ghost"
            size="icon-sm"
            className="rounded-full"
            aria-label="Toggle theme"
            onClick={() =>
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
            }
          >
            <SunIcon className="hidden dark:block" />
            <MoonIcon className="dark:hidden" />
          </Button>
        </nav>
      </div>
    </header>
  )
}
