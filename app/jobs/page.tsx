"use client"

import * as React from "react"
import { Briefcase } from "lucide-react"
import { JobCard } from "@/components/jobs/job-card"
import { JobFilters } from "@/components/jobs/job-filters"
import { JobSearchBar } from "@/components/jobs/job-search-bar"
import { JobsEmptyState } from "@/components/jobs/jobs-empty-state"
import { JobsPagination } from "@/components/jobs/jobs-pagination"
import { JobsResultsHeader } from "@/components/jobs/jobs-results-header"
import { JOBS, PAGE_SIZE, TYPE_COUNTS } from "@/components/jobs/data"
import {
  salaryValue,
  type JobType,
  type SortOption,
} from "@/components/jobs/types"

export default function JobsPage() {
  const [query, setQuery] = React.useState("")
  const [searchTerm, setSearchTerm] = React.useState("")
  const [selectedTypes, setSelectedTypes] = React.useState<JobType[]>([
    "Full-time",
  ])
  const [typeFilterActive, setTypeFilterActive] = React.useState(false)
  const [sort, setSort] = React.useState<SortOption>("recent")
  const [bookmarkedIds, setBookmarkedIds] = React.useState<string[]>([])
  const [page, setPage] = React.useState(1)
  const resultsRef = React.useRef<HTMLElement>(null)

  function toggleType(type: JobType) {
    setTypeFilterActive(true)
    setSelectedTypes((current) =>
      current.includes(type)
        ? current.filter((value) => value !== type)
        : [...current, type]
    )
    setPage(1)
  }

  function toggleBookmark(id: string) {
    setBookmarkedIds((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id]
    )
  }

  function handleSearch() {
    setSearchTerm(query)
    setPage(1)
  }

  function handleSortChange(nextSort: SortOption) {
    setSort(nextSort)
    setPage(1)
  }

  function resetFilters() {
    setQuery("")
    setSearchTerm("")
    setSelectedTypes(["Full-time"])
    setTypeFilterActive(false)
    setPage(1)
  }

  const normalizedQuery = searchTerm.trim().toLowerCase()

  const filteredJobs = JOBS.filter((job) => {
    const matchesType =
      !typeFilterActive ||
      selectedTypes.length === 0 ||
      job.employment.some((type) => selectedTypes.includes(type))

    const matchesQuery =
      normalizedQuery.length === 0 ||
      [job.title, job.company, job.location].some((field) =>
        field.toLowerCase().includes(normalizedQuery)
      )

    return matchesType && matchesQuery
  })

  const sortedJobs =
    sort === "recent"
      ? filteredJobs
      : [...filteredJobs].sort((a, b) => {
          if (sort === "salary-high") {
            return salaryValue(b.salary) - salaryValue(a.salary)
          }

          return salaryValue(a.salary) - salaryValue(b.salary)
        })

  const totalPages = Math.max(1, Math.ceil(sortedJobs.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const visibleJobs = sortedJobs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  )

  function goToPage(nextPage: number) {
    setPage(Math.min(Math.max(nextPage, 1), totalPages))
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="min-h-screen bg-[#07070a] text-white">
      <div className="mx-auto w-full max-w-5xl px-4 pt-5 pb-16 sm:px-6 sm:pt-6">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex items-center gap-2">
            <li className="text-white/35">Public</li>
            <li aria-hidden className="text-white/20">
              /
            </li>
            <li className="flex items-center gap-2 text-white/70">
              <Briefcase
                aria-hidden
                className="size-3.5 text-white/40"
                strokeWidth={1.8}
              />
              Browse Jobs
            </li>
          </ol>
        </nav>

        <JobSearchBar
          query={query}
          onQueryChange={setQuery}
          onSearch={handleSearch}
        />

        <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6">
          <JobFilters
            selectedTypes={selectedTypes}
            counts={TYPE_COUNTS}
            onToggleType={toggleType}
          />

          <section
            ref={resultsRef}
            aria-labelledby="results-heading"
            className="scroll-mt-24"
          >
            <JobsResultsHeader
              total={sortedJobs.length}
              sort={sort}
              onSortChange={handleSortChange}
            />

            <div className="mt-3 flex flex-col gap-3">
              {visibleJobs.length > 0 ? (
                visibleJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    bookmarked={bookmarkedIds.includes(job.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))
              ) : (
                <JobsEmptyState onReset={resetFilters} />
              )}
            </div>

            {visibleJobs.length > 0 && (
              <JobsPagination
                page={currentPage}
                totalPages={totalPages}
                onPageChange={goToPage}
              />
            )}
          </section>
        </div>
      </div>
    </div>
  )
}
