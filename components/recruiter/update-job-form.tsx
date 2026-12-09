"use client"

import * as React from "react"
import Link from "next/link"
import {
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

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"] as const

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

const textareaClass =
  "min-h-[96px] resize-y rounded-lg border-white/10 bg-[#15151c] px-3 py-2.5 text-sm leading-relaxed text-white placeholder:text-white/25 focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-[#15151c]"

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
    <section className="border-t border-white/[0.07] pt-5">
      <header className="mb-4 flex items-center gap-2.5">
        <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#8b5cf6]/15 text-[#b7a4fb]">
          <Icon aria-hidden className="size-3.5" strokeWidth={1.8} />
        </span>
        <h2 className="text-sm font-semibold tracking-tight text-white">
          <span className="mr-1.5 text-white/35">{step}.</span>
          {title}
        </h2>
      </header>
      <div className="space-y-5">{children}</div>
    </section>
  )
}

function SalaryField({
  id,
  name,
  defaultValue,
}: {
  id: string
  name: string
  defaultValue: string
}) {
  return (
    <div className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-[#15151c] px-1.5 text-sm text-white transition-colors focus-within:border-[#8b5cf6]/60 focus-within:ring-2 focus-within:ring-[#8b5cf6]/20 dark:bg-[#15151c]">
      <span
        aria-hidden="true"
        className="grid h-7 w-7 shrink-0 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-xs font-medium text-white/60"
      >
        $
      </span>
      <Input
        id={id}
        name={name}
        inputMode="numeric"
        defaultValue={defaultValue}
        className="h-full flex-1 border-0 bg-transparent px-1.5 text-sm text-white shadow-none focus-visible:border-0 focus-visible:ring-0 dark:bg-transparent dark:focus-visible:ring-0"
      />
    </div>
  )
}

export function UpdateJobForm({ jobId }: { jobId: string }) {
  const [jobType, setJobType] =
    React.useState<(typeof JOB_TYPES)[number]>("Full-time")
  const [remote, setRemote] = React.useState(true)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const values = Object.fromEntries(formData.entries())

    // TODO: send the updated job to the API.
    console.log("Update job", jobId, { ...values, "job-type": jobType, remote })
  }

  return (
    <form onSubmit={handleSubmit} className="text-white">
      <div>
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[11px] text-white/40"
        >
          <Link
            href="/dashboard/recruiter/manage-jobs"
            className="transition-colors hover:text-white/70"
          >
            Manage Jobs
          </Link>
          <ChevronRight aria-hidden className="size-3" />
          <Link
            href="/dashboard/recruiter/manage-jobs"
            className="transition-colors hover:text-white/70"
          >
            Job Listings
          </Link>
          <ChevronRight aria-hidden className="size-3" />
          <span className="text-white/55">Update Job Post</span>
        </nav>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
          Update Job Post
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-white/45">
          Modify position specifications, compensation range, and candidate
          requirements for this listing.
        </p>
      </div>

      <div className="mt-6 space-y-6">
        <Section icon={BriefcaseBusiness} step={1} title="Basic Information">
          <Field label="Job Title" htmlFor="job-title" required>
            <Input
              id="job-title"
              name="job-title"
              defaultValue="Frontend Developer"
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
              checked={remote}
              onCheckedChange={setRemote}
              aria-label="Allow remote work"
              className="data-checked:bg-[#8b5cf6] data-unchecked:bg-white/15 [&_[data-slot=switch-thumb]]:bg-white"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Job Location" htmlFor="job-location" required>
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
              <SalaryField
                id="min-salary"
                name="min-salary"
                defaultValue="120"
              />
            </Field>

            <Field label="Max Salary / Rate" htmlFor="max-salary">
              <SalaryField
                id="max-salary"
                name="max-salary"
                defaultValue="160"
              />
            </Field>

            <Field label="Frequency">
              <Select
                name="frequency"
                defaultValue="hour"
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
              className={cn(textareaClass, "min-h-[104px]")}
            />
          </Field>

          <Field label="Qualifications & Requirements" htmlFor="qualifications">
            <Textarea
              id="qualifications"
              name="qualifications"
              placeholder={
                "+ 5+ years of experience with React, TypeScript, and modern state architectures\n+ Deep understanding of component composition and custom hooks\n+ Experience partnering closely with product teams and UI/UX designers"
              }
              className={textareaClass}
            />
          </Field>
        </Section>

        <section className="border-t border-white/[0.07] pt-5">
          <Button
            type="submit"
            className="h-9 rounded-lg bg-[#5b4ce0] px-4 text-sm font-medium text-white hover:bg-[#6c5ce7] focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/30"
          >
            Update Job
          </Button>
        </section>
      </div>
    </form>
  )
}
