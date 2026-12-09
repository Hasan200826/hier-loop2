import type { ElementType } from "react"
import Link from "next/link"
import { headers } from "next/headers"
import {
  BadgeCheck,
  ChevronRight,
  CodeXml,
  GitCompareArrows,
  Globe,
  MapPin,
  Megaphone,
  PenTool,
  Plus,
} from "lucide-react"
import { cn } from "cn"

import { JobRow, type JobPost } from "@/components/recruiter/job-row"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { recruiterJobs, type SavedJob } from "@/lib/api/jobs"
import { auth } from "@/lib/auth"
import { number } from "better-auth"

// const JOBS: JobPost[] = [
//   {
//     title: "Frontend Developer",
//     dept: "Engineering",
//     deptClassName: "text-[#22d3ee]",
//     company: "HirePulse Network",
//     location: "Remote (New York, USA)",
//     locationIcon: Globe,
//     type: "Full-time",
//     compensation: "$25 - $40 / hr",
//     applicants: 34,
//     status: "Active",
//     deadline: "May 30, 2025",
//     deadlineNote: "Posted 4d ago",
//     icon: CodeXml,
//     iconClassName: "border-[#7c3aed]/25 bg-[#7c3aed]/10 text-[#a78bfa]",
//   },
//   {
//     title: "Senior Product Designer",
//     dept: "Design",
//     deptClassName: "text-[#fb923c]",
//     company: "HirePulse Labs",
//     location: "London, UK (Hybrid)",
//     locationIcon: MapPin,
//     type: "Full-time",
//     compensation: "€90k - €115k / yr",
//     applicants: 18,
//     status: "Active",
//     deadline: "Jun 14, 2025",
//     deadlineNote: "Posted 3w ago",
//     icon: PenTool,
//     iconClassName: "border-[#f97316]/25 bg-[#f97316]/10 text-[#fb923c]",
//   },
//   {
//     title: "DevOps Specialist",
//     dept: "Infrastructure",
//     deptClassName: "text-[#38bdf8]",
//     company: "HirePulse Platform",
//     location: "Berlin, Germany",
//     locationIcon: MapPin,
//     type: "Full-time",
//     compensation: "€95k - €120k / yr",
//     applicants: 12,
//     status: "Active",
//     deadline: "Jun 30, 2025",
//     deadlineNote: "Posted 2m ago",
//     icon: GitCompareArrows,
//     iconClassName: "border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#7dd3fc]",
//   },
//   {
//     title: "Product Marketing Lead",
//     dept: "Marketing",
//     deptClassName: "text-[#c084fc]",
//     company: "HirePulse Network",
//     location: "Remote (EU/US)",
//     locationIcon: Globe,
//     type: "Full-time",
//     compensation: "€80k - €105k / yr",
//     applicants: 27,
//     status: "Active",
//     deadline: "Jul 15, 2025",
//     deadlineNote: "Posted 5d ago",
//     icon: Megaphone,
//     iconClassName: "border-[#a855f7]/25 bg-[#a855f7]/10 text-[#d8b4fe]",
//   },
//   {
//     title: "QA Automation Engineer",
//     dept: "Quality",
//     deptClassName: "text-[#93c5fd]",
//     company: "HirePulse Platform",
//     location: "Dublin, Ireland (Hybrid)",
//     locationIcon: MapPin,
//     type: "Part-time",
//     compensation: "€35 - €50 / hr",
//     applicants: 8,
//     status: "Expired",
//     deadline: "May 01, 2025",
//     deadlineNote: "Closed",
//     icon: BadgeCheck,
//     iconClassName: "border-[#6366f1]/25 bg-[#6366f1]/10 text-[#818cf8]",
//   },
// ]

type JobListItem = JobPost & { _id: string }

type CategoryStyle = {
  label: string
  deptClassName: string
  icon: ElementType
  iconClassName: string
}

const categoryStyles: Record<string, CategoryStyle> = {
  engineering: {
    label: "Engineering",
    deptClassName: "text-[#22d3ee]",
    icon: CodeXml,
    iconClassName: "border-[#7c3aed]/25 bg-[#7c3aed]/10 text-[#a78bfa]",
  },
  design: {
    label: "Design",
    deptClassName: "text-[#fb923c]",
    icon: PenTool,
    iconClassName: "border-[#f97316]/25 bg-[#f97316]/10 text-[#fb923c]",
  },
  product: {
    label: "Product",
    deptClassName: "text-[#c084fc]",
    icon: GitCompareArrows,
    iconClassName: "border-[#6366f1]/25 bg-[#6366f1]/10 text-[#818cf8]",
  },
  marketing: {
    label: "Marketing",
    deptClassName: "text-[#c084fc]",
    icon: Megaphone,
    iconClassName: "border-[#a855f7]/25 bg-[#a855f7]/10 text-[#d8b4fe]",
  },
  operations: {
    label: "Operations",
    deptClassName: "text-[#38bdf8]",
    icon: BadgeCheck,
    iconClassName: "border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#7dd3fc]",
  },
}

const fallbackCategory: CategoryStyle = {
  label: "General",
  deptClassName: "text-white/60",
  icon: BadgeCheck,
  iconClassName: "border-white/10 bg-white/[0.04] text-white/60",
}

const deadlineFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
})

const frequencyLabels: Record<string, string> = {
  year: "yr",
  month: "mo",
  hour: "hr",
}

function parseDeadline(value: string) {
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? null : date
}

function formatDeadline(value: string) {
  const date = parseDeadline(value)
  return date ? deadlineFormatter.format(date) : "No deadline"
}

function getDeadlineState(value: string) {
  const date = parseDeadline(value)
  if (!date) {
    return { status: "Active" as const, note: "Open" }
  }

  const now = new Date()
  const today = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate()
  )
  const deadlineDay = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate()
  )
  const daysLeft = Math.round((deadlineDay - today) / 86_400_000)

  if (daysLeft < 0) {
    return { status: "Expired" as const, note: "Closed" }
  }
  if (daysLeft === 0) {
    return { status: "Active" as const, note: "Closes today" }
  }
  if (daysLeft === 1) {
    return { status: "Active" as const, note: "Closes tomorrow" }
  }
  return { status: "Active" as const, note: `Closes in ${daysLeft}d` }
}

function formatCompensation(job: SavedJob) {
  const min = job["min-salary"]
  const max = job["max-salary"]
  const frequency = frequencyLabels[job.frequency]
  const suffix = frequency ? ` / ${frequency}` : ""

  if (min && max) {
    return `$${min} - $${max}${suffix}`
  }
  if (min || max) {
    return `$${min || max}${suffix}`
  }
  return "Not specified"
}

function toJobListItem(job: SavedJob): JobListItem {
  const category = categoryStyles[job["job-category"]] ?? fallbackCategory
  const { status, note } = getDeadlineState(job.deadline)
  const location = job.remote
    ? `${job["job-location"]} • Remote`
    : job["job-location"]

  return {
    _id: job._id,
    title: job["job-title"],
    dept: category.label,
    deptClassName: category.deptClassName,
    company: job["company-name"],
    location,
    locationIcon: job.remote ? Globe : MapPin,
    type: job["job-type"],
    compensation: formatCompensation(job),
    applicants: job.applicants ?? 0,
    status,
    deadline: formatDeadline(job.deadline),
    deadlineNote: note,
    icon: category.icon,
    iconClassName: category.iconClassName,
  }
}


const headClass =
  "h-10 px-1.5 text-[9.5px] font-semibold tracking-[0.12em] whitespace-nowrap text-white/30 uppercase"

const ManageJobsPage = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  })
  const recruiterEmail = session?.user?.email
//
  const JOBS:JobListItem[] = recruiterEmail
    ? (await recruiterJobs(recruiterEmail)).map(toJobListItem)
    : []
  console.log(JOBS);
  
  return (
    <div className="w-full max-w-full min-w-0 text-white">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[11px] text-white/40"
          >
            <Link
              href="/dashboard/recruiter/manage-jobs"
              className="transition-colors hover:text-white/70"
            >
              Manage Jobs
            </Link>
            <ChevronRight aria-hidden className="size-3 text-white/25" />
            <span className="text-white/55">Job Listings &amp; Postings</span>
          </nav>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
            Manage Job Posts
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-white/45">
            Review live listings, monitor applicants, and update job details
            across your organization.
          </p>
        </div>

        <Button
          render={<Link href="/dashboard/recruiter/add-job" />}
          nativeButton={false}
          className="h-8 shrink-0 gap-1.5 self-start rounded-lg bg-gradient-to-r from-[#6d5df6] to-[#5b4ce0] px-3 text-xs font-medium text-white shadow-[0_8px_24px_rgba(91,76,224,0.28)] hover:from-[#7c6cf6] hover:to-[#6c5ce7] focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/30"
        >
          <Plus aria-hidden className="size-3.5" strokeWidth={2.4} />
          New Job Post
        </Button>
      </div>

      <div className="@container mt-6 w-full max-w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#101016]">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.02]">
              <TableHead className={cn(headClass, "pl-4")}>
                Job Title &amp; Dept
              </TableHead>
              <TableHead
                className={cn(headClass, "hidden @min-[540px]:table-cell")}
              >
                Company &amp; Location
              </TableHead>
              <TableHead
                className={cn(headClass, "hidden @min-[720px]:table-cell")}
              >
                Type
              </TableHead>
              <TableHead
                className={cn(headClass, "hidden @min-[640px]:table-cell")}
              >
                Compensation
              </TableHead>
              <TableHead
                className={cn(headClass, "hidden @min-[880px]:table-cell")}
              >
                Applicants
              </TableHead>
              <TableHead
                className={cn(headClass, "hidden @min-[380px]:table-cell")}
              >
                Status
              </TableHead>
              <TableHead
                className={cn(headClass, "hidden @min-[880px]:table-cell")}
              >
                Deadline
              </TableHead>
              <TableHead className={cn(headClass, "pr-3 text-right")}>
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {JOBS.map((job) => (
              <JobRow key={job._id} job={job} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default ManageJobsPage
