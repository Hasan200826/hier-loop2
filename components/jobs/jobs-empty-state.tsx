import { Button } from "@/components/ui/button"

type JobsEmptyStateProps = {
  onReset: () => void
}

export function JobsEmptyState({ onReset }: JobsEmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-white/10 bg-[#111017] px-6 py-14 text-center">
      <p className="text-sm font-medium text-white">
        No jobs match your filters
      </p>
      <p className="mt-1 text-xs text-white/40">
        Try a different keyword or select another job type.
      </p>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onReset}
        className="mt-4 border-white/12 bg-transparent text-white/80 hover:bg-white/[0.06] hover:text-white dark:border-white/12 dark:bg-transparent"
      >
        Reset filters
      </Button>
    </div>
  )
}
