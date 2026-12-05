export const profile = {
  name: "Rishi Kumar",
  role: "Backend engineer",
  location: "Delhi, India",
  timezone: "Asia/Kolkata",
  email: "godevrishi@gmail.com",
  socials: [
    {
      label: "GitHub",
      handle: "iamrishi7",
      href: "https://github.com/iamrishi7",
    },
    {
      label: "LinkedIn",
      handle: "rishi-kumar-dezynation",
      href: "https://linkedin.com/in/rishi-kumar-dezynation",
    },
    {
      label: "Email",
      handle: "godevrishi@gmail.com",
      href: "mailto:godevrishi@gmail.com",
    },
  ],
}

/** The stack, told as the path one request takes through a system I build. */
export const layers = [
  {
    id: "client",
    label: "Client",
    note: "Where the request starts. Typed screens that send exactly what the API expects.",
    tools: ["Next.js", "React", "Vue", "Inertia.js", "Livewire", "TypeScript"],
  },
  {
    id: "app",
    label: "Application",
    note: "Laravel APIs designed contract-first, with strict HTTP semantics and auth at the door.",
    tools: ["PHP 8", "Laravel", "REST", "GraphQL", "Sanctum", "Passport"],
  },
  {
    id: "queue",
    label: "Queues",
    note: "Slow or flaky work moves off the request. Retries, backoff, and webhooks that are safe to replay.",
    tools: ["Redis", "Horizon", "Supervisor", "Webhooks", "Stripe", "Meta API"],
  },
  {
    id: "data",
    label: "Storage",
    note: "Indexed, migrated without downtime, and locked when two writes race for the same row.",
    tools: ["PostgreSQL", "MySQL", "Redis", "Row locks", "Encryption at rest"],
  },
  {
    id: "ops",
    label: "Shipping",
    note: "Containers, pipelines, and a test on every path that touches money.",
    tools: ["Docker", "Linux", "CI/CD", "PHPUnit", "Telescope", "Claude Code"],
  },
] as const

type WorkItem = {
  year: string
  title: string
  kind: string
  body: string
  tags: string[]
  link?: { href: string; label: string }
}

export const work: WorkItem[] = [
  {
    year: "Beta",
    title: "SaaS for luxury shoppers",
    kind: "In beta",
    link: { href: "https://teamlancer.io", label: "teamlancer.io" },
    body: "A SaaS product built for luxury shoppers. A Laravel backend with an Inertia and React front end, PostgreSQL as the system of record, and Redis for cache and queues.",
    tags: ["Laravel", "Inertia", "React", "PostgreSQL", "Redis"],
  },
  {
    year: "2026",
    title: "PromptEdit × Pixelforge",
    kind: "Take-home for a job application",
    link: {
      href: "https://job-pixelforge-vtjk1b-756a84-72-61-172-37.sslip.io",
      label: "Live demo",
    },
    body: "Users pay per generation for images from an asynchronous API. Every charge is stored in integer nanodollars, recorded exactly once, and refunded when generation fails. Webhooks are handled whether they arrive twice, out of order, or not at all. Daily spend is reconciled against the provider to the nanodollar.",
    tags: ["Laravel 13", "Inertia v3", "Vue 3", "PostgreSQL"],
  },
  {
    year: "2025—26",
    title: "Opeline CRM",
    kind: "Contract · SaaS",
    body: "Built new modules for an established CRM. A private documents module with permissions, versioning and a full audit trail. Task management with queued reminders and live updates. Backward-compatible migrations kept every deploy at zero downtime.",
    tags: ["Laravel", "Inertia", "React", "Next.js"],
  },
  {
    year: "2022—24",
    title: "NXGenius payment portal",
    kind: "Contract · Fintech",
    body: "The only backend developer on a portal that moved real money, from architecture to incident response, for two years. Atomic locking and strict transactions stopped race conditions. Built encrypted storage, role-based access and multi-channel OTP. Payment code had PHPUnit coverage on every critical path.",
    tags: ["Laravel", "MySQL", "Redis", "PHPUnit"],
  },
  {
    year: "Side",
    title: "CRM for UHNWI agencies",
    kind: "Side project",
    link: { href: "https://lumoscrm.com", label: "lumoscrm.com" },
    body: "A modular CRM for high-touch client work: a Laravel API core, an Inertia and React console for operators, and a Next.js surface for clients. Automated pull-request analysis flags security and performance risks before review.",
    tags: ["Laravel", "React", "Next.js", "Claude API"],
  },
]

/** How code actually gets written: Claude Code at the keyboard, me on the decisions. */
export const workflow = [
  {
    step: "Spec",
    body: "I write down the contract first: the data model, edge cases, and what must never happen, like a double charge.",
  },
  {
    step: "Drive",
    body: "Claude Code writes most of the code from that spec, in the repo, with project rules it reads every session.",
  },
  {
    step: "Guard",
    body: "Tests, static analysis and types decide whether it works, not how convincing the diff looks.",
  },
  {
    step: "Review",
    body: "I read every change that touches money, auth or the schema line by line before it ships.",
  },
]
