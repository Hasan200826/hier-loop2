import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SORT_OPTIONS, type SortOption } from "@/components/jobs/types"

type JobsSortSelectProps = {
  value: SortOption
  onValueChange: (value: SortOption) => void
}

export function JobsSortSelect({ value, onValueChange }: JobsSortSelectProps) {
  return (
    <Select
      items={[...SORT_OPTIONS]}
      value={value}
      onValueChange={(nextValue) =>
        onValueChange((nextValue as SortOption | null) ?? "recent")
      }
    >
      <SelectTrigger
        size="sm"
        aria-label="Sort jobs"
        className="gap-1 border-0 bg-transparent px-2 text-xs text-white/70 shadow-none hover:bg-white/[0.06] data-[size=sm]:h-7 dark:bg-transparent dark:hover:bg-white/[0.06]"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        align="end"
        alignItemWithTrigger={false}
        className="border border-white/10 bg-[#141319] text-white ring-0"
      >
        {SORT_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
