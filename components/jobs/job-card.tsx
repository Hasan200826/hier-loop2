import { Banknote, Bookmark } from "lucide-react"
import { cn } from "cn"
import { badgeToneClasses, type Job } from "@/components/jobs/types"

type JobCardProps = {
  job: Job
  bookmarked: boolean
  onToggleBookmark: (id: string) => void
}

export function JobCard({ job, bookmarked, onToggleBookmark }: JobCardProps) {
  return (
    <article className="group/job rounded-xl border border-white/10 bg-[#111017] p-4 transition-colors hover:border-white/15">
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className={cn(
            "grid size-12 shrink-0 place-items-center rounded-lg border border-white/[0.06]",
            job.logoTint
          )}
        >
          {job.logo}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate text-[15px] font-semibold text-white">
                {job.title}
              </h3>
              <p className="mt-0.5 truncate text-xs text-white/40">
                {job.company} <span className="text-white/25">•</span>{" "}
                {job.location}
              </p>
            </div>

            <button
              type="button"
              aria-label={
                bookmarked
                  ? `Remove ${job.title} from saved jobs`
                  : `Save ${job.title}`
              }
              aria-pressed={bookmarked}
              onClick={() => onToggleBookmark(job.id)}
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-md transition-colors hover:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none",
                bookmarked ? "text-[#a78bfa]" : "text-white/35 hover:text-white"
              )}
            >
              <Bookmark
                aria-hidden
                className="size-4"
                strokeWidth={1.7}
                fill={bookmarked ? "currentColor" : "none"}
              />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-white/55">
              <Banknote
                aria-hidden
                className="size-3.5 text-white/35"
                strokeWidth={1.7}
              />
              {job.salary}
            </span>

            {job.badges.map((badge) => (
              <span
                key={badge.label}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium",
                  badgeToneClasses[badge.tone]
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full",
                    badge.tone === "green" && "bg-[#4ade80]",
                    badge.tone === "neutral" && "bg-white/35",
                    badge.tone === "amber" && "bg-[#fbbf24]"
                  )}
                />
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
