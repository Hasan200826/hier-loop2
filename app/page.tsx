import { Cta } from "@/components/cta"
import { Features } from "@/components/features"
import { Hero } from "@/components/hero"
import { Pricing } from "@/components/pricing"
import { Roles } from "@/components/roles"

export default function Page() {
  return (
    <div>
      <Hero />
      <Roles />
      <Features />
      <Pricing />
      <Cta />
    </div>
  )
}
