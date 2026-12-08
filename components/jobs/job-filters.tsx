import { Check } from "lucide-react"
import { cn } from "cn"
import { JOB_TYPES, type JobType } from "@/components/jobs/types"

type JobFiltersProps = {
  selectedTypes: JobType[]
  counts: Record<JobType, number>
  onToggleType: (type: JobType) => void
}

export function JobFilters({
  selectedTypes,
  counts,
  onToggleType,
}: JobFiltersProps) {
  return (
    <aside className="h-fit rounded-xl border border-white/10 bg-[#111017] p-4 lg:sticky lg:top-24">
      <h2 className="text-sm font-semibold text-white">Filters</h2>

      <div className="mt-4">
        <p className="text-xs font-medium text-white/45">Job Type</p>

        <div className="mt-2 flex flex-col gap-0.5">
          {JOB_TYPES.map((type) => {
            const checked = selectedTypes.includes(type)

            return (
              <label
                key={type}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-md px-1.5 py-1.5 text-xs text-white/70 transition-colors hover:bg-white/[0.04] hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <span className="relative grid place-items-center">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleType(type)}
                      className="peer size-4 cursor-pointer appearance-none rounded-[4px] border border-white/25 bg-transparent transition-colors outline-none checked:border-white checked:bg-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50"
                    />
                    <Check
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute size-3 text-[#0b0a0f] transition-opacity",
                        checked ? "opacity-100" : "opacity-0"
                      )}
                      strokeWidth={3}
                    />
                  </span>
                  {type}
                </span>
                <span className="text-white/30">{counts[type]}</span>
              </label>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
