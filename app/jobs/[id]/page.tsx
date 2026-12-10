import type { ReactNode } from "react"
import type { LucideIcon } from "lucide-react"
import {
  BadgeCheck,
  Bookmark,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  Clock,
  DollarSign,
  ExternalLink,
  Globe2,
  HeartPulse,
  Info,
  Laptop,
  MapPin,
  PiggyBank,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getJobsById, type SavedJob } from "@/lib/api/jobs"
import { CATEGORY_ITEMS } from "@/lib/job-options"

type JobDetails = {
  title: string
  company: string
  verified: boolean
  salary: string
  location: string
  jobType: string
  experience: string
  description: string
  responsibilities: string[]
  skills: string[]
  requirements: string[]
  benefits: { label: string; icon: LucideIcon }[]
  overview: { size: string; industry: string; website?: string }
}

const DEFAULT_BENEFITS: JobDetails["benefits"] = [
  { label: "Full Health & Dental", icon: HeartPulse },
  { label: "Competitive 401K", icon: PiggyBank },
  { label: "Latest Hardware Stipend", icon: Laptop },
  { label: "Unlimited PTO", icon: CalendarClock },
]

/** Shown when the API is unreachable, so the page never renders empty. */
const fallbackJob: JobDetails = {
  title: "Senior Product Designer",
  company: "CloudScale AI",
  verified: true,
  salary: "$140K - $160K",
  location: "Remote (US)",
  jobType: "Full-time",
  experience: "5+ Years",
  description:
    "At CloudScale AI, we are building the next generation of cloud-native analytics platforms. We are looking for a Senior Product Designer to lead design across our SaaS products — from early-stage exploration to polished production experiences. You'll collaborate closely with engineering and product managers to define user flows, information architecture, and visual design systems.",
  responsibilities: [
    "Lead the end-to-end design process for major platform features, from discovery through launch.",
    "Collaborate with cross-functional partners to understand user needs and translate them into intuitive UI/UX.",
    "Define and maintain design systems, component libraries, and visual standards across web and mobile.",
    "Mentor and review junior designers, ensuring consistency and scalability across the product.",
    "Partner with product and engineering to ship high-quality design specs, documentation, and handoff assets.",
    "Advocate for accessibility, usability testing, and inclusive design in every product decision.",
  ],
  skills: ["Figma", "Prototyping", "Figma Design", "Basic Photoshop"],
  requirements: [
    "5+ years of product design experience with 2+ years in SaaS or data-driven applications.",
    "Proven track record shipping end-to-end product features from ideation to launch.",
  ],
  benefits: DEFAULT_BENEFITS,
  overview: {
    size: "200 - 500 Employee",
    industry: "SaaS / Artificial Intelligence",
    website: "https://cloudscale.ai",
  },
}

const JobDetailsPage = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  const { id } = await params
  const job = await getJobDetails(id)

  return (
    <div className="min-h-screen bg-[#07070a] px-4 py-6 sm:px-6 lg:py-10">
      <div className="mx-auto w-full max-w-5xl space-y-5">
        <JobHeader job={job} />

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_320px]">
          <JobBody job={job} />
          <CompanyOverview job={job} />
        </div>
      </div>
    </div>
  )
}

export default JobDetailsPage

/** Loads the job from the API and adapts it to the page's view model. */
async function getJobDetails(id: string): Promise<JobDetails> {
  try {
    const job = await getJobsById(id)

    if (!job?._id || !job["job-title"]) {
      return fallbackJob
    }

    return toJobDetails(job)
  } catch {
    // The API can be offline during local development — keep the page usable.
    return fallbackJob
  }
}

function toJobDetails(job: SavedJob): JobDetails {
  const category = getCategoryLabel(job["job-category"])
  const responsibilities = toList(job.responsibilities)
  const requirements = toList(job.qualifications)

  return {
    title: job["job-title"],
    company: job["company-name"],
    verified: job.status?.toLowerCase() === "active",
    salary: `$${formatAmount(job["min-salary"])} - $${formatAmount(job["max-salary"])}`,
    location: `${job["job-location"]}${job.isRemote ? " (Remote)" : ""}`,
    jobType: formatJobType(job["job-type"]),
    experience: getExperience(job.qualifications),
    description: buildDescription(job, category),
    responsibilities,
    skills: [
      category,
      formatJobType(job["job-type"]),
      job.isRemote ? "Remote" : "On-site",
    ],
    requirements,
    benefits: DEFAULT_BENEFITS,
    overview: {
      size: "Not specified",
      industry: category,
    },
  }
}

function buildDescription(job: SavedJob, category: string) {
  const location = `${job["job-location"]}${job.isRemote ? " (Remote)" : ""}`
  const type = formatJobType(job["job-type"]).toLowerCase()

  return `${job["company-name"]} is looking for a ${job["job-title"]} to join its ${category} team in ${location}. This ${type} role offers the chance to work on products that customers rely on every day.`
}

function getExperience(qualifications: string) {
  const match = qualifications?.match(/(\d+)\+?\s*(?:years?|yrs?)/i)
  return match ? `${match[1]}+ Years` : "Not specified"
}

function formatAmount(value: string) {
  const amount = Number(value)

  if (!Number.isFinite(amount)) {
    return value
  }

  return amount >= 1000 ? `${Math.round(amount / 1000)}k` : `${amount}`
}

function formatJobType(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function formatLabel(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function getCategoryLabel(value: string) {
  return (
    CATEGORY_ITEMS.find((item) => item.value === value)?.label ??
    formatLabel(value)
  )
}

/** Turns an API text field into bullet items (one per line or bullet). */
function toList(value: string | undefined) {
  if (!value) {
    return []
  }

  return value
    .split(/\r?\n|•/)
    .map((line) => line.replace(/^\s*(?:[-*]|\d+[.)])\s*/, "").trim())
    .filter(Boolean)
}

function JobHeader({ job }: { job: JobDetails }) {
  const meta: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: DollarSign, label: "Salary", value: job.salary },
    { icon: MapPin, label: "Location", value: job.location },
    { icon: Briefcase, label: "Job type", value: job.jobType },
    { icon: Clock, label: "Experience", value: job.experience },
  ]

  return (
    <Card className="gap-0 border border-white/[0.06] bg-[#0b0b0f] py-0 ring-0">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <span
              aria-hidden
              className="grid size-12 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-gradient-to-br from-[#2f9bff]/25 to-[#6c5ce7]/20 text-base font-semibold text-[#9ecbff]"
            >
              {job.company.charAt(0)}
            </span>

            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {job.title}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span className="text-sm text-white/60">{job.company}</span>

                {job.verified ? (
                  <Badge
                    variant="outline"
                    className="border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  >
                    <BadgeCheck data-icon="inline-start" />
                    Verified Employer
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="icon-lg"
              variant="outline"
              aria-label="Save this job"
              className="rounded-full border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/[0.06] hover:text-white"
            >
              <Bookmark />
            </Button>

            <Button
              size="lg"
              className="rounded-full bg-white px-5 text-black hover:bg-white/90"
            >
              Apply Now
            </Button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {meta.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5"
            >
              <item.icon
                aria-hidden
                className="size-4 text-[#a78bfa]"
                strokeWidth={1.8}
              />
              <p className="mt-3 text-sm font-medium text-white">
                {item.value}
              </p>
              <p className="mt-0.5 text-[11px] text-white/40">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}

function JobBody({ job }: { job: JobDetails }) {
  return (
    <Card className="gap-0 border border-white/[0.06] bg-[#0b0b0f] py-0 ring-0">
      <ContentSection title="Job Description">
        <p>{job.description}</p>
      </ContentSection>

      {job.responsibilities.length > 0 ? (
        <ContentSection
          title="Responsibilities"
          action={
            <Info
              aria-hidden
              className="size-3.5 text-[#a78bfa]"
              strokeWidth={2}
            />
          }
        >
          <ul className="space-y-2.5">
            {job.responsibilities.map((item) => (
              <li key={item} className="flex gap-2.5">
                <Check
                  aria-hidden
                  className="mt-1 size-3.5 shrink-0 text-emerald-400"
                  strokeWidth={2.4}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ContentSection>
      ) : null}

      {job.skills.length > 0 || job.requirements.length > 0 ? (
        <ContentSection title="Requirements">
          {job.skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="outline"
                  className="h-6 border-white/[0.08] bg-white/[0.03] px-2.5 text-white/60"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          ) : null}

          {job.requirements.length > 0 ? (
            <ul className="mt-4 space-y-2.5">
              {job.requirements.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    aria-hidden
                    className="mt-2 size-1 shrink-0 rounded-full bg-white/25"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </ContentSection>
      ) : null}

      <ContentSection title="Benefits">
        <div className="grid gap-2.5 sm:grid-cols-2">
          {job.benefits.map((benefit) => (
            <div
              key={benefit.label}
              className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#8b5cf6]/10 text-[#a78bfa]">
                <benefit.icon
                  aria-hidden
                  className="size-4"
                  strokeWidth={1.8}
                />
              </span>
              <span className="text-xs font-medium text-white/70">
                {benefit.label}
              </span>
            </div>
          ))}
        </div>
      </ContentSection>
    </Card>
  )
}

function CompanyOverview({ job }: { job: JobDetails }) {
  return (
    <Card className="h-fit gap-0 border border-white/[0.06] bg-[#0b0b0f] py-0 ring-0 lg:sticky lg:top-6">
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-[#6c5ce7] via-[#3b2f8f] to-[#15121f]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(255,255,255,0.28),transparent_50%)]"
        />
        <div
          aria-hidden
          className="absolute -right-10 -bottom-12 size-40 rounded-full bg-[#2f9bff]/25 blur-3xl"
        />
        <span className="relative grid size-14 place-items-center rounded-2xl border border-white/15 bg-black/25 backdrop-blur-sm">
          <Building2
            aria-hidden
            className="size-7 text-white/85"
            strokeWidth={1.4}
          />
        </span>
      </div>

      <div className="p-5">
        <h2 className="text-base font-semibold text-white">Company Overview</h2>
        <p className="mt-1 text-xs text-white/40">{job.company}</p>

        <dl className="mt-4 space-y-3">
          <OverviewRow label="Size" value={job.overview.size} />
          <OverviewRow label="Industry" value={job.overview.industry} />
        </dl>

        {job.overview.website ? (
          <Button
            variant="outline"
            nativeButton={false}
            className="mt-5 w-full rounded-full border-white/10 bg-transparent text-white/70 hover:bg-white/[0.06] hover:text-white"
            render={
              <a href={job.overview.website} target="_blank" rel="noreferrer" />
            }
          >
            <Globe2 data-icon="inline-start" />
            Visit Website
            <ExternalLink data-icon="inline-end" className="text-white/35" />
          </Button>
        ) : null}
      </div>
    </Card>
  )
}

function OverviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className="text-xs text-white/40">{label}</dt>
      <dd className="truncate text-xs font-medium text-white/70">{value}</dd>
    </div>
  )
}

function ContentSection({
  title,
  action,
  children,
}: {
  title: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section className="border-b border-white/[0.06] p-5 last:border-b-0 sm:p-6">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold text-white">{title}</h2>
        {action}
      </div>
      <div className="mt-3 text-sm leading-6 text-white/55">{children}</div>
    </section>
  )
}
