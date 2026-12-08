import { JobsSortSelect } from "@/components/jobs/jobs-sort-select"
import type { SortOption } from "@/components/jobs/types"

type JobsResultsHeaderProps = {
  total: number
  sort: SortOption
  onSortChange: (sort: SortOption) => void
}

export function JobsResultsHeader({
  total,
  sort,
  onSortChange,
}: JobsResultsHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2
        id="results-heading"
        aria-live="polite"
        className="text-[15px] font-semibold text-white"
      >
        Found {total.toLocaleString("en-US")} Professional Jobs
      </h2>

      <div className="flex items-center gap-1">
        <span className="text-xs text-white/35">Sort by</span>
        <JobsSortSelect value={sort} onValueChange={onSortChange} />
      </div>
    </div>
  )
}
