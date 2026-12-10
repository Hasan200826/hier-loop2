import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "cn"

export type JobPage = number | "ellipsis"

export const JOBS_PER_PAGE = 4

export type JobPaginationSearchParams = Record<
  string,
  string | string[] | undefined
>

type JobPaginationProps = {
  pages: JobPage[]
  currentPage?: number
  basePath?: string
  searchParams?: JobPaginationSearchParams
}

export function getPageCount(totalJobs: number, perPage = JOBS_PER_PAGE) {
  return Math.max(1, Math.ceil(totalJobs / perPage))
}

export function buildJobPages(totalPages: number, currentPage = 1): JobPage[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  let start = Math.max(2, currentPage - 1)
  let end = Math.min(totalPages - 1, currentPage + 1)

  if (currentPage <= 3) {
    start = 2
    end = Math.min(totalPages - 1, 3)
  } else if (currentPage >= totalPages - 2) {
    start = Math.max(2, totalPages - 3)
    end = totalPages - 1
  }

  const pages: JobPage[] = [1]

  if (start > 2) {
    pages.push("ellipsis")
  }

  for (let page = start; page <= end; page += 1) {
    pages.push(page)
  }

  if (end < totalPages - 1) {
    pages.push("ellipsis")
  }

  pages.push(totalPages)

  return pages
}

function buildHref(
  basePath: string,
  searchParams: JobPaginationSearchParams,
  page: number
) {
  const params = new URLSearchParams()

  for (const [key, value] of Object.entries(searchParams)) {
    if (key === "page" || value === undefined) {
      continue
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        params.append(key, item)
      }
    } else {
      params.set(key, value)
    }
  }

  if (page > 1) {
    params.set("page", String(page))
  }

  const queryString = params.toString()

  return queryString ? `${basePath}?${queryString}` : basePath
}

const navButtonClass =
  "grid size-8 place-items-center rounded-lg text-white/35 transition-colors hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/40 focus-visible:outline-none"

export function JobPagination({
  pages,
  currentPage = 1,
  basePath = "/jobs",
  searchParams = {},
}: JobPaginationProps) {
  const previousPage = currentPage - 1
  const nextPage = currentPage + 1
  const lastPage = pages.reduce<number>(
    (last, page) => (typeof page === "number" ? page : last),
    currentPage
  )

  return (
    <nav
      aria-label="Job results pages"
      className="mt-6 flex items-center justify-center gap-1.5"
    >
      {currentPage > 1 ? (
        <Link
          href={buildHref(basePath, searchParams, previousPage)}
          aria-label="Previous page"
          className={navButtonClass}
        >
          <ChevronLeft aria-hidden className="size-4" strokeWidth={2} />
        </Link>
      ) : (
        <span
          aria-hidden
          className={cn(navButtonClass, "pointer-events-none opacity-40")}
        >
          <ChevronLeft aria-hidden className="size-4" strokeWidth={2} />
        </span>
      )}

      {pages.map((page, index) =>
        page === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden
            className="grid size-8 place-items-center text-xs text-white/30"
          >
            ...
          </span>
        ) : (
          <Link
            key={page}
            href={buildHref(basePath, searchParams, page)}
            aria-label={`Page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={cn(
              "grid size-8 place-items-center rounded-lg border text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/40 focus-visible:outline-none",
              page === currentPage
                ? "border-white/15 bg-white text-[#0b0b10]"
                : "border-white/[0.06] bg-[#111117] text-white/45 hover:border-white/15 hover:text-white"
            )}
          >
            {page}
          </Link>
        )
      )}

      {currentPage < lastPage ? (
        <Link
          href={buildHref(basePath, searchParams, nextPage)}
          aria-label="Next page"
          className={navButtonClass}
        >
          <ChevronRight aria-hidden className="size-4" strokeWidth={2} />
        </Link>
      ) : (
        <span
          aria-hidden
          className={cn(navButtonClass, "pointer-events-none opacity-40")}
        >
          <ChevronRight aria-hidden className="size-4" strokeWidth={2} />
        </span>
      )}
    </nav>
  )
}
