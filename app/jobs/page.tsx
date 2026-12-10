import { getJobs } from '@/lib/api/jobs';
import React from 'react';
import {
  buildJobPages,
  getPageCount,
  JobPagination,
  JOBS_PER_PAGE,
} from "@/components/jobs/job-pagination"
import { JobCard } from "@/components/jobs/job-card"
import {
  JobFilters,
  type JobFilterGroup,
} from "@/components/jobs/job-filters"
import { JobResultsHeader } from "@/components/jobs/job-results-header"
import { JobSearchBar } from "@/components/jobs/job-search-bar"
import { CATEGORY_ITEMS, JOB_TYPES } from "@/lib/job-options"

function formatFilterLabel(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

const BrowesPage =async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {
  const search = await searchParams;
  const query = new URLSearchParams(search).toString();
  console.log(query);
  const jobs =await getJobs(query)
  console.log(jobs);

  const searchValue = Array.isArray(search.search)
    ? (search.search[0] ?? "")
    : (search.search ?? "")

  const pageParam = Array.isArray(search.page) ? search.page[0] : search.page
  const requestedPage = Math.max(1, Math.floor(Number(pageParam)) || 1)
  const pageCount = getPageCount(jobs.length)
  const currentPage = Math.min(requestedPage, pageCount)
  const firstJobIndex = (currentPage - 1) * JOBS_PER_PAGE
  const currentJobs = jobs.slice(firstJobIndex, firstJobIndex + JOBS_PER_PAGE)

  const filters: JobFilterGroup[] = [
    {
      title: "Job Type",
      name: "job-type",
      options: [
        { label: "All", count: jobs.length, checked: true },
        ...JOB_TYPES.map((type) => ({
          label: formatFilterLabel(type),
          count: jobs.filter((job) => job["job-type"] === type).length,
        })),
      ],
    },
    {
      title: "Job Category",
      name: "job-category",
      options: [
        { label: "All", count: jobs.length, checked: true },
        ...CATEGORY_ITEMS.map((category) => ({
          label: category.label,
          count: jobs.filter(
            (job) => job["job-category"] === category.value
          ).length,
        })),
      ],
    },
    {
      title: "Remote",
      name: "isRemote",
      type: "checkbox",
      options: [
        {
          label: "Remote only",
          count: jobs.filter((job) => job.isRemote).length,
        },
      ],
    },
  ]

  return (
    <div className="bg-[#07070a] px-4 py-6 sm:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <div className="rounded-2xl border border-white/[0.06] bg-[#0b0b0f] p-4 sm:p-5">
          <JobSearchBar defaultValue={searchValue} />

          <div className="mt-5 grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
            <JobFilters filters={filters} />

            <section aria-label="Job results" className="min-w-0">
              <JobResultsHeader count={jobs.length} />

              {currentJobs.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {currentJobs.map((job) => (
                    <li key={job._id}>
                      <JobCard job={job} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-white/[0.08] p-10 text-center text-sm text-white/40">
                  No jobs found. Try a different search.
                </div>
              )}

              <JobPagination
                pages={buildJobPages(pageCount, currentPage)}
                currentPage={currentPage}
                basePath="/jobs"
                searchParams={search}
              />
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowesPage;
