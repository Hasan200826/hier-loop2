import type { ElementType } from "react"
import {
  Bookmark,
  Building2,
  Clock,
  DollarSign,
  MapPin,
  Wifi,
} from "lucide-react"
import { cn } from "cn"

import type { SavedJob } from "@/lib/api/jobs"

const logoStyles = [
  "from-[#2f9bff]/25 to-[#6c5ce7]/20 text-[#9ecbff]",
  "from-[#ff7a1a]/25 to-[#ffb020]/15 text-[#ffc38a]",
  "from-[#6c5ce7]/25 to-[#a78bfa]/20 text-[#c4b5fd]",
  "from-[#10b981]/25 to-[#2f9bff]/20 text-[#6ee7b7]",
] as const

function getLogoStyle(value: string) {
  let hash = 0

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0
  }

  return logoStyles[hash % logoStyles.length]
}

function formatAmount(value: string) {
  const amount = Number(value)

  if (!Number.isFinite(amount)) {
    return value
  }

  return amount >= 1000 ? `${Math.round(amount / 1000)}k` : `${amount}`
}

function formatJobType(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ")
}

function Tag({
  icon: Icon,
  children,
  className,
}: {
  icon: ElementType
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-1 text-[10px] font-medium text-white/55",
        className
      )}
    >
      <Icon aria-hidden className="size-3" strokeWidth={1.8} />
      {children}
    </span>
  )
}

type JobCardProps = {
  job: SavedJob
}

export function JobCard({ job }: JobCardProps) {
  const company = job["company-name"]
  const salary = `$${formatAmount(job["min-salary"])} - $${formatAmount(job["max-salary"])}`

  return (
    <article className="rounded-xl border border-white/[0.06] bg-[#14141a] p-4 transition-colors hover:border-white/[0.12] hover:bg-[#17171e]">
      <div className="flex items-start gap-3">
        <span
          aria-hidden
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-gradient-to-br text-sm font-semibold",
            getLogoStyle(company)
          )}
        >
          {company.charAt(0).toUpperCase()}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-white">
                {job["job-title"]}
              </h3>

              <p className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-white/40">
                <span className="text-white/55">{company}</span>
                <span aria-hidden className="text-white/20">
                  ·
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin
                    aria-hidden
                    className="size-3 shrink-0"
                    strokeWidth={1.8}
                  />
                  {job["job-location"]}
                  {job.isRemote ? " (Remote)" : ""}
                </span>
              </p>
            </div>

            <button
              type="button"
              aria-label={`Save ${job["job-title"]}`}
              className="grid size-7 shrink-0 place-items-center rounded-md text-white/30 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/40 focus-visible:outline-none"
            >
              <Bookmark aria-hidden className="size-3.5" strokeWidth={1.8} />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Tag icon={DollarSign}>{salary}</Tag>
            <Tag icon={Clock}>{formatJobType(job["job-type"])}</Tag>
            <Tag
              icon={job.isRemote ? Wifi : Building2}
              className={
                job.isRemote
                  ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                  : "border-amber-500/20 bg-amber-500/10 text-amber-400"
              }
            >
              {job.isRemote ? "Remote" : "On-site"}
            </Tag>
          </div>
        </div>
      </div>
    </article>
  )
}
