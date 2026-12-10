export const JOB_TYPES = [
  "full-time",
  "part-time",
  "contract",
  "internship",
] as const

export const CATEGORY_ITEMS = [
  { value: "engineering", label: "Engineering & Tech" },
  { value: "design", label: "Design & Creative" },
  { value: "product", label: "Product & Project" },
  { value: "marketing", label: "Marketing & Growth" },
  { value: "operations", label: "Operations" },
] as const

export const FREQUENCY_ITEMS = [
  { value: "year", label: "per Year" },
  { value: "month", label: "per Month" },
  { value: "hour", label: "per Hour" },
] as const
