"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { TriangleAlert, Trash2 } from "lucide-react"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { deleteJob } from "@/lib/actions/jobs"

export function DeleteJobDialog({
  jobId,
  jobTitle,
}: {
  jobId: string
  jobTitle: string
}) {
  const router = useRouter()
  const [open, setOpen] = React.useState(false)
  const [deleting, setDeleting] = React.useState(false)

  async function handleDelete() {
    setDeleting(true)
    try {
      await deleteJob(jobId)
      setOpen(false)
      toast.add({
        type: "success",
        title: "Job deleted",
        description: `"${jobTitle}" has been removed from your listings.`,
      })
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        title: "Delete failed",
        description:
          error instanceof Error
            ? error.message
            : "Please try again in a moment.",
      })
    } finally {
      setDeleting(false)
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon-xs"
            aria-label={`Delete ${jobTitle}`}
            className="size-5 border-white/10 bg-white/[0.03] text-white/45 hover:bg-[#ef4444]/15 hover:text-[#f87171] dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-[#ef4444]/15"
          />
        }
      >
        <Trash2 aria-hidden className="size-2.5" />
      </AlertDialogTrigger>

      <AlertDialogContent
        size="sm"
        className="border border-white/10 bg-[#101016] text-white ring-white/10 sm:max-w-sm"
      >
        <AlertDialogHeader className="place-items-start text-left">
          <AlertDialogMedia className="mb-1 bg-[#ef4444]/10 text-[#f87171]">
            <TriangleAlert aria-hidden className="size-5" strokeWidth={1.8} />
          </AlertDialogMedia>
          <AlertDialogTitle className="text-sm font-semibold text-white">
            Delete this job post?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-xs leading-relaxed text-white/45">
            <span className="font-medium text-white/75">
              &ldquo;{jobTitle}&rdquo;
            </span>{" "}
            will be permanently removed along with its details. This action
            can&rsquo;t be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter className="border-white/10 bg-white/[0.02]">
          <AlertDialogCancel
            size="sm"
            disabled={deleting}
            className="border-white/10 bg-white/[0.03] text-white/60 hover:bg-white/[0.06] hover:text-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
          >
            Cancel
          </AlertDialogCancel>
          <Button
            type="button"
            size="sm"
            disabled={deleting}
            onClick={handleDelete}
            className="border-[#ef4444]/30 bg-[#ef4444]/15 text-[#fca5a5] hover:bg-[#ef4444]/25 hover:text-[#fecaca] focus-visible:border-[#ef4444]/60 focus-visible:ring-[#ef4444]/30"
          >
            <Trash2 aria-hidden className="size-3" />
            {deleting ? "Deleting…" : "Delete job"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
