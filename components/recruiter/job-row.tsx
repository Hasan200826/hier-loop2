import type { ElementType } from "react"
import { MoreVertical, Pencil, Trash2, Users } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { TableCell, TableRow } from "@/components/ui/table"
import Link from "next/link"

type JobStatus = "Active" | "Expired"

export type JobPost = {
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

const cellClass = "px-1.5 py-3 align-middle"

export function JobRow({ job }: { job: JobPost }) {
  const Icon = job.icon
  const LocationIcon = job.locationIcon
  const status = statusStyles[job.status]

  return (
    <TableRow className="border-white/[0.08] hover:bg-white/[0.02]">
      <TableCell className={cn(cellClass, "pl-4")}>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-md border",
              job.iconClassName
            )}
          >
            <Icon aria-hidden className="size-3.5" strokeWidth={1.8} />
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

      <TableCell className={cn(cellClass, "hidden @min-[540px]:table-cell")}>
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

      <TableCell className={cn(cellClass, "hidden @min-[720px]:table-cell")}>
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

      <TableCell className={cn(cellClass, "hidden @min-[880px]:table-cell")}>
        <span className="inline-flex items-center gap-1 text-[10px] whitespace-nowrap text-[#a5b4fc]/90">
          <Users
            aria-hidden
            className="size-2.5 text-[#a5b4fc]/80"
            strokeWidth={1.8}
          />
          {job.applicants} Candidates
        </span>
      </TableCell>

      <TableCell className={cn(cellClass, "hidden @min-[380px]:table-cell")}>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9.5px] font-medium whitespace-nowrap",
            status.badge
          )}
        >
          <span aria-hidden className={cn("size-1 rounded-full",status.dot )} />
          {job.status}
        </span>
      </TableCell>

      <TableCell className={cn(cellClass, "hidden @min-[880px]:table-cell")}>
        <p className="text-[10px] whitespace-nowrap text-white/70">
          {job.deadline}
        </p>
        <p className="mt-0.5 text-[9px] whitespace-nowrap text-white/30">
          {job.deadlineNote}
        </p>
      </TableCell>

      <TableCell className={cn(cellClass, "pr-3")}>
        <div className="flex items-center justify-end gap-1.5">
          <Link
            href={`/dashboard/recruiter/manage-jobs/update/${job._id}`}
            type="button"
            size="xs"
            className=" flex justify-center items-center h-6 gap-1 rounded-md border border-[#4c3f8a]/40 bg-[#2b2550] px-1.5 text-[9.5px] font-medium text-[#c4b5fd] hover:bg-[#342d5e] hover:text-[#ddd6fe] focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/30"
          >
            <Pencil aria-hidden className="size-2.5" />
            Update
          </Link>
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
}
