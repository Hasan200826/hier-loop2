import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type JobSearchBarProps = {
  query: string
  onQueryChange: (query: string) => void
  onSearch: () => void
}

export function JobSearchBar({
  query,
  onQueryChange,
  onSearch,
}: JobSearchBarProps) {
  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch()
      }}
      className="mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-[#111017] py-3 pr-3 pl-4"
    >
      <Search
        aria-hidden
        className="size-4 shrink-0 text-white/35"
        strokeWidth={1.8}
      />
      <Input
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search by job title, keywords..."
        aria-label="Search jobs"
        className="h-9 flex-1 border-0 bg-transparent px-0 text-sm text-white shadow-none placeholder:text-white/35 focus-visible:border-0 focus-visible:ring-0 dark:bg-transparent"
      />
      <Button
        type="submit"
        size="lg"
        className="h-10 shrink-0 rounded-lg bg-white px-5 font-semibold text-[#0b0a0f] hover:bg-white/90 focus-visible:ring-white/40"
      >
        Search Jobs
      </Button>
    </form>
  )
}
