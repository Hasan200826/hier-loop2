"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  MapPin,
  MapPinned,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/toast"
import { createJob, type NewJob } from "@/lib/actions/jobs"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

const JOB_TYPES = ["full-time", "part-time", "contract", "internship"] as const

const CATEGORY_ITEMS = [
  { value: "engineering", label: "Engineering & Tech" },
  { value: "design", label: "Design & Creative" },
  { value: "product", label: "Product & Project" },
  { value: "marketing", label: "Marketing & Growth" },
  { value: "operations", label: "Operations" },
]

const FREQUENCY_ITEMS = [
  { value: "year", label: "per Year" },
  { value: "month", label: "per Month" },
  { value: "hour", label: "per Hour" },
]

const inputClass =
  "h-9 rounded-lg border-white/10 bg-[#15151c] px-3 text-sm text-white placeholder:text-white/25 focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-[#15151c]"

const iconInputClass = cn(inputClass, "pl-9")

const selectTriggerClass =
  "h-9 w-full rounded-lg border-white/10 bg-[#15151c] px-3 text-sm text-white focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-[#15151c] dark:hover:bg-[#1a1a23]"

const selectContentClass =
  "border-white/10 bg-[#16161d] text-white ring-white/10"

function Field({
  label,
  htmlFor,
  required,
  className,
  children,
}: {
  label: string
  htmlFor?: string
  required?: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={htmlFor} className="text-xs font-medium text-white/60">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-[#a78bfa]">
            *
          </span>
        ) : null}
      </Label>
      {children}
    </div>
  )
}

function Section({
  icon: Icon,
  step,
  title,
  children,
}: {
  icon: React.ElementType
  step: number
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-white/10 bg-[#101016]">
      <header className="flex items-center gap-2.5 border-b border-white/10 px-5 py-3.5">
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#8b5cf6]/15 text-[#b7a4fb]">
          <Icon aria-hidden className="size-3.5" strokeWidth={1.8} />
        </span>
        <h2 className="text-sm font-semibold tracking-tight text-white">
          <span className="mr-1.5 text-white/35">{step}.</span>
          {title}
        </h2>
      </header>
      <div className="space-y-5 p-5">{children}</div>
    </section>
  )
} 
 function AddJobPage() {
  const [jobTitle, setJobTitle] = React.useState("Frontend Developer")
  const [jobType, setJobType] =
    React.useState<(typeof JOB_TYPES)[number]>("Full-time")
  const [isRemote, setisRemote] = React.useState(true)
  const routhe = useRouter()
  const {
    data: session,
    isPending, //loading state
    error, //error object
    refetch, //refetch the session
  } = authClient.useSession()
  console.log(session)
  const user = session?.user
  console.log(user)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const read = (name: string) => String(formData.get(name) ?? "").trim()

    if (!user?.email) {
      toast.add({
        type: "error",
        title: "Sign in required",
        description: "Please sign in again before publishing a job.",
      })
      return
    }

    const jobData: NewJob = {
      "job-title": read("job-title"),
      "company-name": read("company-name"),
      "job-category": read("job-category"),
      "job-location": read("job-location"),
      deadline: read("deadline"),
      "min-salary": read("min-salary"),
      "max-salary": read("max-salary"),
      frequency: (read("frequency") || "year") as NewJob["frequency"],
      responsibilities: read("responsibilities"),
      qualifications: read("qualifications"),
      "job-type": jobType,
      isRemote,
      "status": "active",
      applicants:0,
      recruiterEmail: user.email,

    }

    const addJob = await createJob(jobData)
    console.log(addJob)

    if (addJob.insertedId) {
      toast.add({
        type: "success",
        title: "Job published",
        description: `${jobTitle.trim() || "Your job"} is now live across the hireloop network.`,
      })
      routhe.push('/dashboard/recruiter/manage-jobs')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="text-white">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[11px] text-white/40"
          >
            <Link
              href="/dashboard/recruiter/jobs"
              className="transition-colors hover:text-white/70"
            >
              Manage Jobs
            </Link>
            <ChevronRight aria-hidden className="size-3" />
            <span className="text-white/55">Create New Listing</span>
          </nav>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
            Post a New Job
          </h1>
          <p className="mt-1.5 max-w-xl text-sm text-white/45">
            Fill in the position specifications to attract qualified talent
            across our network.
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-5">
        <Section icon={BriefcaseBusiness} step={1} title="Basic Information">
          <Field label="Job Title" htmlFor="job-title" required>
            <Input
              id="job-title"
              name="job-title"
              value={jobTitle}
              onChange={(event) => setJobTitle(event.target.value)}
              placeholder="e.g. Senior Product Designer"
              className={inputClass}
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Company Name" htmlFor="company-name" required>
              <div className="relative">
                <Building2
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35"
                  strokeWidth={1.7}
                />
                <Input
                  id="company-name"
                  name="company-name"
                  defaultValue="HireFlow Network"
                  className={iconInputClass}
                />
              </div>
            </Field>

            <Field label="Job Category" required>
              <Select
                name="job-category"
                defaultValue="engineering"
                items={CATEGORY_ITEMS}
              >
                <SelectTrigger className={selectTriggerClass}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={selectContentClass}>
                  {CATEGORY_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field label="Job Type">
            <div
              role="group"
              aria-label="Job type"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {JOB_TYPES.map((type) => {
                const active = jobType === type

                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setJobType(type)}
                    className={cn(
                      "h-9 rounded-lg border text-sm transition-colors focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/40 focus-visible:outline-none",
                      active
                        ? "border-[#8b5cf6] bg-[#8b5cf6]/10 text-white"
                        : "border-white/10 bg-[#15151c] text-white/50 hover:border-white/20 hover:text-white/80"
                    )}
                  >
                    {type}
                  </button>
                )
              })}
            </div>
          </Field>
        </Section>

        <Section
          icon={MapPinned}
          step={2}
          title="Location, Compensation & Timeline"
        >
          <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-[#15151c] px-3.5 py-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/60">
              <MapPinned aria-hidden className="size-4" strokeWidth={1.7} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-white">
                Remote Work Allowed (Relocation)
              </p>
              <p className="mt-0.5 text-xs text-white/40">
                Enable remote or distributed candidates applications
              </p>
            </div>
            <Switch
              checked={isRemote}
              onCheckedChange={setisRemote}
              aria-label="Allow remote work"
              className="data-checked:bg-[#8b5cf6] data-unchecked:bg-white/15 [&_[data-slot=switch-thumb]]:bg-white"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Job Location" htmlFor="job-location">
              <div className="relative">
                <MapPin
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35"
                  strokeWidth={1.7}
                />
                <Input
                  id="job-location"
                  name="job-location"
                  defaultValue="New York, USA"
                  className={iconInputClass}
                />
              </div>
            </Field>

            <Field label="Application Deadline" htmlFor="deadline" required>
              <div className="relative">
                <CalendarDays
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/35"
                  strokeWidth={1.7}
                />
                <Input
                  id="deadline"
                  name="deadline"
                  type="date"
                  defaultValue="2026-08-31"
                  className={cn(
                    iconInputClass,
                    "appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                  )}
                />
              </div>
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Min Salary / Rate" htmlFor="min-salary">
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-white/35">
                  $
                </span>
                <Input
                  id="min-salary"
                  name="min-salary"
                  inputMode="numeric"
                  defaultValue="120"
                  className={cn(inputClass, "pl-7")}
                />
              </div>
            </Field>

            <Field label="Max Salary / Rate" htmlFor="max-salary">
              <div className="relative">
                <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-sm text-white/35">
                  $
                </span>
                <Input
                  id="max-salary"
                  name="max-salary"
                  inputMode="numeric"
                  defaultValue="160"
                  className={cn(inputClass, "pl-7")}
                />
              </div>
            </Field>

            <Field label="Frequency">
              <Select
                name="frequency"
                defaultValue="year"
                items={FREQUENCY_ITEMS}
              >
                <SelectTrigger className={selectTriggerClass}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className={selectContentClass}>
                  {FREQUENCY_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
        </Section>

        <Section
          icon={ClipboardList}
          step={3}
          title="Responsibilities & Requirements"
        >
          <Field label="Key Responsibilities" htmlFor="responsibilities">
            <Textarea
              id="responsibilities"
              name="responsibilities"
              placeholder="Describe your involvement in delivering exceptional user interfaces and digital experiences. You will collaborate closely with systems designers and backend engineers to craft responsive, micro-interaction-rich products."
              className="min-h-[104px] resize-y rounded-lg border-white/10 bg-[#15151c] px-3 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/25 focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-[#15151c]"
            />
          </Field>

          <Field label="Qualifications & Requirements" htmlFor="qualifications">
            <Textarea
              id="qualifications"
              name="qualifications"
              placeholder={
                "+ 5+ years of experience with React, TypeScript, and modern state architectures\n+ Deep understanding of component composition and custom hooks\n+ Experience partnering closely with product teams and UI/UX designers"
              }
              className="min-h-[96px] resize-y rounded-lg border-white/10 bg-[#15151c] px-3 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/25 focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-[#15151c]"
            />
          </Field>
        </Section>
        <section className="flex md:justify-end">
          <Button
            type="submit"
            className="h-9 shrink-0 gap-1.5 rounded-lg bg-[#5b4ce0] px-3.5 text-sm font-medium text-white hover:bg-[#6c5ce7] focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/30"
          >
            Publish Job
            <ArrowRight aria-hidden className="size-3.5" strokeWidth={2.2} />
          </Button>
        </section>
      </div>
    </form>
  )
}

export default AddJobPage
