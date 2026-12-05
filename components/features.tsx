import {
  BarChart3,
  Bookmark,
  Building2,
  FileText,
  MousePointerClick,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react"

const features = [
  {
    icon: Search,
    title: "Smart Search",
    description: "Find your ideal job with advanced filters.",
  },
  {
    icon: BarChart3,
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
  },
  {
    icon: Building2,
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
  },
  {
    icon: Bookmark,
    title: "Saved Jobs",
    description: "Manage jobs and favorites on your dashboard.",
  },
  {
    icon: MousePointerClick,
    title: "One-Click Apply",
    description: "Simplify your job applications in one step.",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
  },
  {
    icon: Target,
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth Resources",
    description: "Boost your career with quick interview tips.",
  },
] as const

export function Features() {
  return (
    <section
      aria-labelledby="features-heading"
      className="relative isolate overflow-hidden bg-[#08080c] px-6 py-20 text-white sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[360px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(108,92,231,0.1),transparent_65%)]"
      />

      <div className="mx-auto w-full max-w-[1120px]">
        <div className="flex flex-col items-center text-center">
          <p className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-white/55 uppercase">
            <span aria-hidden className="size-1 rounded-full bg-[#6c8cff]" />
            <Sparkles
              aria-hidden
              className="size-3 text-[#6c8cff]"
              strokeWidth={1.8}
            />
            Features
            <span aria-hidden className="mx-0.5 text-white/25">
              ·
            </span>
            Job
            <Sparkles
              aria-hidden
              className="size-3 text-[#6c8cff]"
              strokeWidth={1.8}
            />
            <span aria-hidden className="size-1 rounded-full bg-[#6c8cff]" />
          </p>

          <h2
            id="features-heading"
            className="mt-5 max-w-[18ch] text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
          >
            Everything you need to succeed
          </h2>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon

            return (
              <li key={feature.title} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/[0.08] bg-[#111115] text-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <Icon aria-hidden className="size-[18px]" strokeWidth={1.5} />
                </span>

                <div className="min-w-0 pt-0.5">
                  <h3 className="text-[15px] font-semibold tracking-tight text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/45">
                    {feature.description}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
