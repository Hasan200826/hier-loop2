import type { ReactNode } from "react"

export const JOB_TYPES = ["Full-time", "Contract", "Freelance"] as const

export type JobType = (typeof JOB_TYPES)[number]

export const SORT_OPTIONS = [
  { value: "recent", label: "Most Recent" },
  { value: "salary-high", label: "Highest Salary" },
  { value: "salary-low", label: "Lowest Salary" },
] as const

export type SortOption = (typeof SORT_OPTIONS)[number]["value"]

export type BadgeTone = "green" | "neutral" | "amber"

export type JobBadge = {
  label: string
  tone: BadgeTone
}

export type Job = {
  id: string
  title: string
  company: string
  location: string
  salary: string
  employment: JobType[]
  badges: JobBadge[]
  logo: ReactNode
  logoTint: string
}

export const badgeToneClasses: Record<BadgeTone, string> = {
  green: "bg-[#132a1f] text-[#4ade80]",
  neutral: "bg-white/[0.07] text-white/60",
  amber: "bg-[#2b1c07] text-[#fbbf24]",
}

export function salaryValue(salary: string) {
  const [low] = salary.match(/\d+/g) ?? []
  return low ? Number(low) : 0
}
