"use client"

import {
  CheckIcon,
  CircleCheckIcon,
  HourglassIcon,
  LockIcon,
  LockOpenIcon,
  MailIcon,
  RotateCwIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  XIcon,
} from "lucide-react"

import { useTicker } from "@/hooks/use-ticker"
import { cn } from "@/lib/utils"

const inr = (n: number) => "₹" + n.toLocaleString("en-IN")

/* ── Atomic locks ─────────────────────────────────────────────────────────── */

type Lane = {
  id: string
  amount: number
  state: "pending" | "locked" | "waiting" | "committed" | "rejected"
}

const LOCK_SCRIPT: {
  balance: number
  a: Lane["state"]
  b: Lane["state"]
  log: string
}[] = [
  {
    balance: 12400,
    a: "pending",
    b: "pending",
    log: "two debits arrive in the same millisecond",
  },
  {
    balance: 12400,
    a: "locked",
    b: "waiting",
    log: "A takes SELECT … FOR UPDATE, B waits",
  },
  {
    balance: 7400,
    a: "committed",
    b: "waiting",
    log: "A commits, lock released",
  },
  {
    balance: 7400,
    a: "committed",
    b: "locked",
    log: "B re-reads the row: 7,400 < 9,000",
  },
  {
    balance: 7400,
    a: "committed",
    b: "rejected",
    log: "B rejected. No double-spend.",
  },
  {
    balance: 7400,
    a: "committed",
    b: "rejected",
    log: "B rejected. No double-spend.",
  },
]

const laneStyle: Record<
  Lane["state"],
  { icon: React.ElementType; label: string; cls: string }
> = {
  pending: {
    icon: HourglassIcon,
    label: "pending",
    cls: "text-muted-foreground",
  },
  waiting: {
    icon: HourglassIcon,
    label: "waiting on lock",
    cls: "text-muted-foreground",
  },
  locked: { icon: LockIcon, label: "holds lock", cls: "text-primary" },
  committed: { icon: CheckIcon, label: "committed", cls: "text-foreground" },
  rejected: {
    icon: XIcon,
    label: "insufficient funds",
    cls: "text-muted-foreground line-through",
  },
}

export function LockDemo() {
  const [ref, tick] = useTicker<HTMLDivElement>(1400)
  const step = LOCK_SCRIPT[tick % LOCK_SCRIPT.length]
  const lanes: Lane[] = [
    { id: "A", amount: 5000, state: step.a },
    { id: "B", amount: 9000, state: step.b },
  ]
  const locked = step.a === "locked" || step.b === "locked"

  return (
    <div ref={ref} className="flex flex-col gap-3 font-mono text-xs">
      <div
        className={cn(
          "flex items-center justify-between rounded-lg border px-4 py-3 transition-colors duration-500",
          locked ? "border-primary bg-primary/5" : "border-border"
        )}
      >
        <span className="flex items-center gap-2 text-muted-foreground">
          {locked ? (
            <LockIcon className="size-3.5 text-primary" />
          ) : (
            <LockOpenIcon className="size-3.5" />
          )}
          accounts#42
        </span>
        <span className="text-base text-foreground tabular-nums">
          {inr(step.balance)}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {lanes.map((lane) => {
          const s = laneStyle[lane.state]
          const Icon = s.icon
          return (
            <div
              key={lane.id}
              className="flex flex-col gap-1 rounded-lg bg-muted/60 px-4 py-3"
            >
              <span className="text-muted-foreground">
                req {lane.id} · debit {inr(lane.amount)}
              </span>
              <span
                className={cn(
                  "flex items-center gap-1.5 transition-colors",
                  s.cls
                )}
              >
                <Icon className="size-3.5 shrink-0" />
                {s.label}
              </span>
            </div>
          )
        })}
      </div>
      <p className="text-muted-foreground">
        <span className="text-primary">›</span> {step.log}
      </p>
    </div>
  )
}

/* ── Integer money ────────────────────────────────────────────────────────── */

export function MoneyDemo() {
  const [ref, tick] = useTicker<HTMLDivElement>(900)
  const n = (tick % 12) + 1
  // Real floating-point accumulation, computed live.
  let float = 0
  for (let i = 0; i < n; i++) float += 0.1
  const cents = n * 10
  const drift = String(float) !== (cents / 100).toString()

  return (
    <div ref={ref} className="flex flex-col gap-2 font-mono text-xs">
      <span className="text-muted-foreground">
        add ₹0.10, {String(n).padStart(2, "0")}×
      </span>
      <div className="flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2">
        <span className="text-muted-foreground">float</span>
        <span
          className={cn(
            "truncate tabular-nums",
            drift ? "text-primary" : "text-foreground"
          )}
        >
          {String(float)}
        </span>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2">
        <span className="text-muted-foreground">int paise</span>
        <span className="flex items-center gap-1.5 text-foreground tabular-nums">
          {cents} <CheckIcon className="size-3.5 text-primary" />
        </span>
      </div>
    </div>
  )
}

/* ── Idempotent webhooks ──────────────────────────────────────────────────── */

const EVENTS = [
  { id: "evt_101", note: "processed", ok: true },
  { id: "evt_101", note: "duplicate, skipped", ok: false },
  { id: "evt_103", note: "early, held", ok: false },
  { id: "evt_102", note: "processed", ok: true },
  { id: "evt_103", note: "processed", ok: true },
  { id: "evt_104", note: "processed", ok: true },
]

export function WebhookDemo() {
  const [ref, tick] = useTicker<HTMLDivElement>(1100)
  const end = (tick % EVENTS.length) + 1
  const visible = EVENTS.slice(Math.max(0, end - 4), end)

  return (
    <div
      ref={ref}
      className="flex h-[136px] flex-col justify-end gap-1.5 overflow-hidden font-mono text-xs"
    >
      {visible.map((e, i) => (
        <div
          key={`${e.id}-${end - visible.length + i}`}
          className="flex animate-in items-center justify-between gap-2 rounded-md bg-muted/60 px-3 py-1.5 duration-500 fade-in slide-in-from-bottom-2"
        >
          <span className="text-foreground">{e.id}</span>
          <span
            className={cn(
              "flex items-center gap-1.5",
              e.ok ? "text-foreground" : "text-muted-foreground"
            )}
          >
            {e.ok ? (
              <CircleCheckIcon className="size-3.5 text-primary" />
            ) : (
              <RotateCwIcon className="size-3.5" />
            )}
            {e.note}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ── Zero-downtime migrations ─────────────────────────────────────────────── */

const PHASES = [
  "add column",
  "backfill",
  "dual write",
  "swap reads",
  "drop old",
]

export function MigrationDemo() {
  const [ref, tick] = useTicker<HTMLDivElement>(1000)
  const phase = tick % (PHASES.length + 1)

  return (
    <div ref={ref} className="flex flex-col gap-3 font-mono text-xs">
      <div className="flex gap-1">
        {PHASES.map((p, i) => (
          <div
            key={p}
            className={cn(
              "h-1.5 flex-1 rounded-full transition-colors duration-500",
              i < phase ? "bg-primary" : "bg-muted"
            )}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="text-foreground">
          {phase === 0 ? "deploy queued" : PHASES[phase - 1]}
        </span>
        <span className="text-muted-foreground">
          {Math.min(phase, PHASES.length)}/{PHASES.length}
        </span>
      </div>
      <div className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2">
        <span className="text-muted-foreground">uptime during deploy</span>
        <span className="text-foreground tabular-nums">100.00%</span>
      </div>
    </div>
  )
}

/* ── 2FA / OTP ────────────────────────────────────────────────────────────── */

const CODES = ["482913", "605127"]

export function OtpDemo() {
  const [ref, tick] = useTicker<HTMLDivElement>(450)
  const cycle = Math.floor(tick / 10)
  const t = tick % 10
  const code = CODES[cycle % CODES.length]
  const viaEmail = cycle % 2 === 1
  const filled = Math.min(t, 6)
  const verified = t >= 7

  return (
    <div ref={ref} className="flex flex-col gap-3 font-mono text-xs">
      <span className="flex items-center gap-1.5 text-muted-foreground">
        {viaEmail ? (
          <MailIcon className="size-3.5" />
        ) : (
          <SmartphoneIcon className="size-3.5" />
        )}
        {viaEmail ? "SMS failed, retried via email" : "sent via SMS"}
      </span>
      <div className="flex gap-1.5">
        {code.split("").map((d, i) => (
          <span
            key={i}
            className={cn(
              "flex h-10 flex-1 items-center justify-center rounded-md border text-base transition-colors duration-300",
              i < filled
                ? "border-foreground/30 text-foreground"
                : "border-border text-transparent",
              verified && "border-primary text-primary"
            )}
          >
            {d}
          </span>
        ))}
      </div>
      <span
        className={cn(
          "flex items-center gap-1.5 transition-opacity duration-300",
          verified ? "text-primary opacity-100" : "opacity-0"
        )}
      >
        <ShieldCheckIcon className="size-3.5" /> verified, delivery logged
      </span>
    </div>
  )
}

/* ── Audit trail ──────────────────────────────────────────────────────────── */

const AUDIT = [
  [
    "14:02:11",
    "ops.priya",
    "updated",
    "invoice#2041.amount",
    "12,400 → 12,900",
  ],
  ["14:02:39", "system", "refunded", "payment#8812", "₹1,250"],
  ["14:03:02", "admin.rk", "granted", "role:finance → user#77", ""],
  ["14:03:15", "client#311", "viewed", "doc#5520 (private)", "v3"],
  ["14:03:48", "system", "rotated", "encryption key", "kid_09"],
  ["14:04:10", "ops.arjun", "revoked", "session#c91f", "2FA reset"],
]

export function AuditDemo() {
  return (
    <div className="relative h-[120px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)] font-mono text-xs">
      <div className="flex animate-[audit-scroll_14s_linear_infinite] flex-col gap-2 motion-reduce:animate-none">
        {[...AUDIT, ...AUDIT].map(([time, who, verb, what, detail], i) => (
          <div
            key={i}
            className="grid grid-cols-[5rem_6rem_5rem_1fr_auto] gap-3 whitespace-nowrap max-sm:grid-cols-[4.5rem_1fr_auto]"
          >
            <span className="text-muted-foreground">{time}</span>
            <span className="truncate text-foreground max-sm:hidden">
              {who}
            </span>
            <span className="text-primary">{verb}</span>
            <span className="truncate text-foreground max-sm:hidden">
              {what}
            </span>
            <span className="text-muted-foreground">{detail}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
