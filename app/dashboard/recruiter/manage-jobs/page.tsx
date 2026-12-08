import type { ElementType } from "react"
import Link from "next/link"
import {
  BadgeCheck,
  ChevronRight,
  CodeXml,
  GitCompareArrows,
  Globe,
  MapPin,
  Megaphone,
  MoreVertical,
  Pencil,
  PenTool,
  Plus,
  Trash2,
  Users,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type JobStatus = "Active" | "Expired"

type JobPost = {
  title: string
  dept: string
  deptClassName: string
  company: string
  location: string
  locationIcon: ElementType
  type: string
  compensation: string
  applicants: number
  status: JobStatus
  deadline: string
  deadlineNote: string
  icon: ElementType
  iconClassName: string
}

const JOBS: JobPost[] = [
  {
    title: "Frontend Developer",
    dept: "Engineering",
    deptClassName: "text-[#22d3ee]",
    company: "HirePulse Network",
    location: "Remote (New York, USA)",
    locationIcon: Globe,
    type: "Full-time",
    compensation: "$25 - $40 / hr",
    applicants: 34,
    status: "Active",
    deadline: "May 30, 2025",
    deadlineNote: "Posted 4d ago",
    icon: CodeXml,
    iconClassName: "border-[#7c3aed]/25 bg-[#7c3aed]/10 text-[#a78bfa]",
  },
  {
    title: "Senior Product Designer",
    dept: "Design",
    deptClassName: "text-[#fb923c]",
    company: "HirePulse Labs",
    location: "London, UK (Hybrid)",
    locationIcon: MapPin,
    type: "Full-time",
    compensation: "€90k - €115k / yr",
    applicants: 18,
    status: "Active",
    deadline: "Jun 14, 2025",
    deadlineNote: "Posted 3w ago",
    icon: PenTool,
    iconClassName: "border-[#f97316]/25 bg-[#f97316]/10 text-[#fb923c]",
  },
  {
    title: "DevOps Specialist",
    dept: "Infrastructure",
    deptClassName: "text-[#38bdf8]",
    company: "HirePulse Platform",
    location: "Berlin, Germany",
    locationIcon: MapPin,
    type: "Full-time",
    compensation: "€95k - €120k / yr",
    applicants: 12,
    status: "Active",
    deadline: "Jun 30, 2025",
    deadlineNote: "Posted 2m ago",
    icon: GitCompareArrows,
    iconClassName: "border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#7dd3fc]",
  },
  {
    title: "Product Marketing Lead",
    dept: "Marketing",
    deptClassName: "text-[#c084fc]",
    company: "HirePulse Network",
    location: "Remote (EU/US)",
    locationIcon: Globe,
    type: "Full-time",
    compensation: "€80k - €105k / yr",
    applicants: 27,
    status: "Active",
    deadline: "Jul 15, 2025",
    deadlineNote: "Posted 5d ago",
    icon: Megaphone,
    iconClassName: "border-[#a855f7]/25 bg-[#a855f7]/10 text-[#d8b4fe]",
  },
  {
    title: "QA Automation Engineer",
    dept: "Quality",
    deptClassName: "text-[#93c5fd]",
    company: "HirePulse Platform",
    location: "Dublin, Ireland (Hybrid)",
    locationIcon: MapPin,
    type: "Part-time",
    compensation: "€35 - €50 / hr",
    applicants: 8,
    status: "Expired",
    deadline: "May 01, 2025",
    deadlineNote: "Closed",
    icon: BadgeCheck,
    iconClassName: "border-[#6366f1]/25 bg-[#6366f1]/10 text-[#818cf8]",
  },
]

const statusStyles: Record<JobStatus, { badge: string; dot: string }> = {
  Active: {
    badge: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    dot: "bg-emerald-400",
  },
  Expired: {
    badge: "border-white/10 bg-white/[0.04] text-white/40",
    dot: "bg-white/30",
  },
}

const headClass =
  "h-10 px-1.5 text-[9.5px] font-semibold tracking-[0.12em] whitespace-nowrap text-white/30 uppercase"
const cellClass = "px-1.5 py-3 align-middle"

const ManageJobsPage = () => {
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
            {JOBS.map((job) => {
              const Icon = job.icon
              const LocationIcon = job.locationIcon
              const status = statusStyles[job.status]

              return (
                <TableRow
                  key={job.title}
                  className="border-white/[0.08] hover:bg-white/[0.02]"
                >
                  <TableCell className={cn(cellClass, "pl-4")}>
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "grid size-7 shrink-0 place-items-center rounded-md border",
                          job.iconClassName
                        )}
                      >
                        <Icon
                          aria-hidden
                          className="size-3.5"
                          strokeWidth={1.8}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">
                          {job.title}
                        </p>
                        <p
                          className={cn(
                            "mt-0.5 truncate text-[10px] font-medium",
                            job.deptClassName
                          )}
                        >
                          {job.dept}
                        </p>
                      </div>
                    </div>
                  </TableCell>

                  <TableCell
                    className={cn(cellClass, "hidden @min-[540px]:table-cell")}
                  >
                    <p className="text-[11px] whitespace-nowrap text-white/75">
                      {job.company}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-[9.5px] whitespace-nowrap text-white/35">
                      <LocationIcon
                        aria-hidden
                        className="size-2.5 shrink-0"
                        strokeWidth={1.8}
                      />
                      {job.location}
                    </p>
                  </TableCell>

                  <TableCell
                    className={cn(cellClass, "hidden @min-[720px]:table-cell")}
                  >
                    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-[9.5px] font-medium whitespace-nowrap text-white/55">
                      {job.type}
                    </span>
                  </TableCell>

                  <TableCell
                    className={cn(
                      cellClass,
                      "hidden text-[10px] whitespace-nowrap text-white/60 @min-[640px]:table-cell"
                    )}
                  >
                    {job.compensation}
                  </TableCell>

                  <TableCell
                    className={cn(cellClass, "hidden @min-[880px]:table-cell")}
                  >
                    <span className="inline-flex items-center gap-1 text-[10px] whitespace-nowrap text-[#a5b4fc]/90">
                      <Users
                        aria-hidden
                        className="size-2.5 text-[#a5b4fc]/80"
                        strokeWidth={1.8}
                      />
                      {job.applicants} Candidates
                    </span>
                  </TableCell>

                  <TableCell
                    className={cn(cellClass, "hidden @min-[380px]:table-cell")}
                  >
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] font-medium whitespace-nowrap",
                        status.badge
                      )}
                    >
                      <span
                        aria-hidden
                        className={cn("size-1 rounded-full", status.dot)}
                      />
                      {job.status}
                    </span>
                  </TableCell>

                  <TableCell
                    className={cn(cellClass, "hidden @min-[880px]:table-cell")}
                  >
                    <p className="text-[10px] whitespace-nowrap text-white/70">
                      {job.deadline}
                    </p>
                    <p className="mt-0.5 text-[9px] whitespace-nowrap text-white/30">
                      {job.deadlineNote}
                    </p>
                  </TableCell>

                  <TableCell className={cn(cellClass, "pr-3")}>
                    <div className="flex items-center justify-end gap-0.5">
                      <Button
                        type="button"
                        size="xs"
                        className="h-6 gap-1 rounded-md border border-[#4c3f8a]/40 bg-[#2b2550] px-1.5 text-[9.5px] font-medium text-[#c4b5fd] hover:bg-[#342d5e] hover:text-[#ddd6fe] focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/30"
                      >
                        <Pencil aria-hidden className="size-2.5" />
                        Update
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        aria-label={`Delete ${job.title}`}
                        className="size-5 border-white/10 bg-white/[0.03] text-white/45 hover:bg-white/[0.06] hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
                      >
                        <Trash2 aria-hidden className="size-2.5" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        aria-label={`More options for ${job.title}`}
                        className="size-5 text-white/35 hover:bg-white/[0.06] hover:text-white dark:hover:bg-white/[0.06]"
                      >
                        <MoreVertical aria-hidden className="size-2.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default ManageJobsPage
