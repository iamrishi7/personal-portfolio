import type { LucideIcon } from "lucide-react"
import {
  BracesIcon,
  CheckCheckIcon,
  CogIcon,
  GaugeIcon,
  KeyRoundIcon,
  LockIcon,
  LockKeyholeIcon,
  RadarIcon,
  ShieldIcon,
  WebhookIcon,
} from "lucide-react"
import {
  siClaude,
  siDocker,
  siGithubactions,
  siGraphql,
  siInertia,
  siLaravel,
  siLinux,
  siLivewire,
  siMeta,
  siMysql,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siReact,
  siRedis,
  siStripe,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons"

/** Brand logos where a brand exists, a lucide icon for concepts. */
const logos: Record<string, SimpleIcon | LucideIcon> = {
  "Next.js": siNextdotjs,
  React: siReact,
  Vue: siVuedotjs,
  "Inertia.js": siInertia,
  Inertia: siInertia,
  Livewire: siLivewire,
  TypeScript: siTypescript,
  "PHP 8": siPhp,
  Laravel: siLaravel,
  REST: BracesIcon,
  GraphQL: siGraphql,
  Sanctum: KeyRoundIcon,
  Passport: ShieldIcon,
  Redis: siRedis,
  Horizon: GaugeIcon,
  Supervisor: CogIcon,
  Webhooks: WebhookIcon,
  Stripe: siStripe,
  "Meta API": siMeta,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  "Row locks": LockIcon,
  "Encryption at rest": LockKeyholeIcon,
  Docker: siDocker,
  Linux: siLinux,
  "CI/CD": siGithubactions,
  PHPUnit: CheckCheckIcon,
  Telescope: RadarIcon,
  "Claude Code": siClaude,
  "Claude API": siClaude,
}

function isSimple(x: SimpleIcon | LucideIcon): x is SimpleIcon {
  return typeof x === "object" && "path" in x
}

/**
 * Renders in the current text colour. On hover inside a `group/badge`,
 * brand logos pick up their own colour (except near-black ones, which would vanish in dark mode).
 */
export function TechLogo({
  name,
  className,
}: {
  name: string
  className?: string
}) {
  const logo = logos[name] ?? logos[name.replace(/ v?\d+$/, "")]
  if (!logo) return null
  if (!isSimple(logo)) {
    const Icon = logo
    return <Icon aria-hidden className={className} />
  }
  const brand = parseInt(logo.hex, 16) > 0x333333 ? `#${logo.hex}` : undefined
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
      style={brand ? ({ "--brand": brand } as React.CSSProperties) : undefined}
      data-brand={brand ? "" : undefined}
    >
      <path d={logo.path} />
    </svg>
  )
}
