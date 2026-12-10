import { ChevronDown } from "lucide-react"

type JobResultsHeaderProps = {
  count: number
}

export function JobResultsHeader({ count }: JobResultsHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h1 className="text-sm font-medium text-white/45">
        Found{" "}
        <span className="font-semibold text-white">
          {count.toLocaleString()} Professional Jobs
        </span>
      </h1>

      <div className="flex items-center gap-2">
        <span className="hidden text-[10px] text-white/30 sm:inline">
          Sort by
        </span>
        <button
          type="button"
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111117] px-2.5 py-1.5 text-[11px] font-medium text-white/60 transition-colors hover:border-white/15 hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/20 focus-visible:outline-none"
        >
          Most Recent
          <ChevronDown
            aria-hidden
            className="size-3.5 text-white/35"
            strokeWidth={2}
          />
        </button>
      </div>
    </div>
  )
}
