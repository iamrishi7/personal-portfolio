import { Nav } from "@/components/nav"
import { Hero } from "@/components/sections/hero"
import { Stack } from "@/components/sections/stack"
import { Principles } from "@/components/sections/principles"
import { Workflow } from "@/components/sections/workflow"
import { Work } from "@/components/sections/work"
import { Contact } from "@/components/sections/contact"

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stack />
        <Principles />
        <Workflow />
        <Work />
        <Contact />
      </main>
    </>
  )
}
