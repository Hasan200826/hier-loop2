import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"

type PageItem = number | "ellipsis"

type JobsPaginationProps = {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

function getPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= 1) {
    return [1]
  }

  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  let pageNumbers: number[]

  if (page <= 2) {
    pageNumbers = [1, 2, 3, totalPages]
  } else if (page >= totalPages - 1) {
    pageNumbers = [1, totalPages - 2, totalPages - 1, totalPages]
  } else {
    pageNumbers = [1, page - 1, page, page + 1, totalPages]
  }

  const visiblePages = [...new Set(pageNumbers)]
    .filter((pageNumber) => pageNumber >= 1 && pageNumber <= totalPages)
    .sort((a, b) => a - b)

  const items: PageItem[] = []

  visiblePages.forEach((pageNumber, index) => {
    const previousPage = visiblePages[index - 1]

    if (previousPage !== undefined && pageNumber - previousPage > 1) {
      items.push("ellipsis")
    }

    items.push(pageNumber)
  })

  return items
}

export function JobsPagination({
  page,
  totalPages,
  onPageChange,
}: JobsPaginationProps) {
  if (totalPages <= 1) {
    return null
  }

  const pageItems = getPageItems(page, totalPages)

  return (
    <nav
      aria-label="Job results pagination"
      className="mt-8 flex items-center justify-center gap-1"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className="text-white/50 hover:bg-white/[0.06] hover:text-white disabled:opacity-40 dark:hover:bg-white/[0.06]"
      >
        <ChevronLeft aria-hidden className="size-4" strokeWidth={1.8} />
      </Button>

      {pageItems.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden
            className="px-1 text-xs text-white/30"
          >
            ...
          </span>
        ) : (
          <Button
            key={item}
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Page ${item}`}
            aria-current={page === item ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={cn(
              "text-white/55 hover:bg-white/[0.06] hover:text-white dark:hover:bg-white/[0.06]",
              page === item &&
                "bg-white text-[#0b0a0f] hover:bg-white/90 hover:text-[#0b0a0f] dark:hover:bg-white/90"
            )}
          >
            {item}
          </Button>
        )
      )}

      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        aria-label="Next page"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className="text-white/50 hover:bg-white/[0.06] hover:text-white disabled:opacity-40 dark:hover:bg-white/[0.06]"
      >
        <ChevronRight aria-hidden className="size-4" strokeWidth={1.8} />
      </Button>
    </nav>
  )
}
