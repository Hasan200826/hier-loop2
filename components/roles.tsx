import Link from "next/link"
import { ArrowRight, Banknote, MapPin, Sparkles } from "lucide-react"

const roles = [
  {
    title: "Senior Frontend Developer",
    description:
      "Build fast, accessible interfaces for a hiring platform used by thousands of teams.",
    location: "New York, USA",
    workplace: "Hybrid",
    salary: "$120K – $150K",
    href: "/jobs/senior-frontend-developer",
  },
  {
    title: "Product Designer",
    description:
      "Shape end-to-end product experiences, from early discovery to polished handoff.",
    location: "San Francisco, USA",
    workplace: "Remote",
    salary: "$110K – $145K",
    href: "/jobs/product-designer",
  },
  {
    title: "Data Scientist",
    description:
      "Turn hiring signals into models that help companies find the right people faster.",
    location: "Austin, USA",
    workplace: "Hybrid",
    salary: "$125K – $160K",
    href: "/jobs/data-scientist",
  },
  {
    title: "Backend Engineer",
    description:
      "Design resilient APIs and services that power search, matching, and messaging.",
    location: "Seattle, USA",
    workplace: "Remote",
    salary: "$130K – $165K",
    href: "/jobs/backend-engineer",
  },
  {
    title: "UX Researcher",
    description:
      "Run mixed-method studies that keep every product decision grounded in real users.",
    location: "Berlin, Germany",
    workplace: "Hybrid",
    salary: "$95K – $120K",
    href: "/jobs/ux-researcher",
  },
  {
    title: "DevOps Engineer",
    description:
      "Own the infrastructure, observability, and release pipeline behind the platform.",
    location: "London, UK",
    workplace: "On-site",
    salary: "$115K – $140K",
    href: "/jobs/devops-engineer",
  },
]

function Roles() {
  return (
    <section
      aria-labelledby="roles-heading"
      className="relative isolate overflow-hidden bg-[#08080c] px-6 py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Ambient glow behind the heading */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(91,91,245,0.12),transparent_65%)]"
      />

      <div className="mx-auto w-full max-w-[1120px]">
        <div className="flex flex-col items-center text-center">
          <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.18em] text-[#a78bfa] uppercase">
            <Sparkles className="size-3.5" strokeWidth={1.75} />
            Start job listings
            <Sparkles className="size-3.5" strokeWidth={1.75} />
          </p>
          <h2
            id="roles-heading"
            className="mt-5 max-w-[22ch] text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
          >
            The roles you&apos;d never find by searching
          </h2>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {roles.map((role) => (
            <li key={role.href} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-[#0b0b0e]/80 p-6 transition-colors hover:border-white/15 hover:bg-[#0e0e13]">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {role.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/45">
                  {role.description}
                </p>

                <div className="mt-5 space-y-2 text-xs text-white/55">
                  <div className="flex items-center gap-2">
                    <MapPin
                      aria-hidden
                      className="size-3.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span>{role.location}</span>
                    <span className="ml-auto rounded-full border border-[#6c5ce7]/30 bg-[#6c5ce7]/15 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#b8aaff]">
                      {role.workplace}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Banknote
                      aria-hidden
                      className="size-3.5 shrink-0"
                      strokeWidth={1.5}
                    />
                    <span className="font-medium text-white/85">
                      {role.salary}
                    </span>
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <div aria-hidden className="h-px w-full bg-white/[0.06]" />
                  <Link
                    href={role.href}
                    className="mt-4 flex items-center justify-between text-xs font-medium text-[#a78bfa] transition-colors hover:text-[#c4b5fd]"
                  >
                    <span>Apply Now</span>
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <Link
            href="/jobs"
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-[#08080c] transition-colors hover:bg-white/90 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:outline-none"
          >
            View all job posts
          </Link>
        </div>
      </div>
    </section>
  )
}

export { Roles }
