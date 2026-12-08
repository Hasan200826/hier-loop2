import { BrainCircuit, Code2, PenTool, UserSearch } from "lucide-react"
import type { Job, JobBadge, JobType } from "@/components/jobs/types"

export const PAGE_SIZE = 4

const BASE_JOBS: Job[] = [
  {
    id: "senior-product-designer",
    title: "Senior Product Designer",
    company: "TechFlow Systems",
    location: "San Francisco, CA (Remote)",
    salary: "$140K - $160K",
    employment: ["Full-time"],
    badges: [
      { label: "Full-time", tone: "green" },
      { label: "Easy Apply", tone: "green" },
    ],
    logo: <PenTool aria-hidden className="size-5" strokeWidth={1.7} />,
    logoTint: "bg-[#1b1430] text-[#a78bfa]",
  },
  {
    id: "lead-frontend-engineer",
    title: "Lead Frontend Engineer",
    company: "PixelCraft Solutions",
    location: "New York, NY",
    salary: "$160K - $210K",
    employment: ["Full-time"],
    badges: [{ label: "Hybrid", tone: "neutral" }],
    logo: <Code2 aria-hidden className="size-5" strokeWidth={1.7} />,
    logoTint: "bg-[#101d31] text-[#60a5fa]",
  },
  {
    id: "ux-researcher",
    title: "UX Researcher",
    company: "CreativeStudio",
    location: "Austin, TX",
    salary: "$110K - $140K",
    employment: ["Contract"],
    badges: [{ label: "Contract", tone: "neutral" }],
    logo: <UserSearch aria-hidden className="size-5" strokeWidth={1.7} />,
    logoTint: "bg-[#2a1809] text-[#fb923c]",
  },
  {
    id: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    company: "HealthAI Corp",
    location: "Boston, MA (Remote)",
    salary: "$180K - $250K",
    employment: ["Full-time"],
    badges: [
      { label: "Senior", tone: "neutral" },
      { label: "Urgent", tone: "amber" },
    ],
    logo: <BrainCircuit aria-hidden className="size-5" strokeWidth={1.7} />,
    logoTint: "bg-[#0d241a] text-[#34d399]",
  },
]

const ROLE_TITLES = [
  "Product Designer",
  "Frontend Engineer",
  "Backend Engineer",
  "Data Scientist",
  "DevOps Engineer",
  "Product Manager",
  "UX Designer",
  "QA Engineer",
  "Mobile Engineer",
  "Content Strategist",
  "Growth Marketer",
  "Customer Success Manager",
  "Sales Engineer",
  "Business Analyst",
  "Security Engineer",
  "Cloud Architect",
]

const SENIORITY = ["", "Senior ", "Lead ", "Principal "]

const COMPANIES = [
  "Northwind Labs",
  "Lumen Health",
  "Orbit Commerce",
  "Aster Analytics",
  "Pinewood Studio",
  "Vertex Cloud",
  "Brightline AI",
  "Nimbus Fintech",
  "Coral Systems",
  "Juniper Media",
  "Kite Robotics",
  "Beacon Education",
  "Summit Software",
  "Harbor Digital",
  "Fable Interactive",
  "Evergreen Data",
]

const LOCATIONS = [
  "San Francisco, CA (Remote)",
  "New York, NY",
  "Austin, TX",
  "Seattle, WA (Remote)",
  "Boston, MA",
  "Denver, CO",
  "Chicago, IL (Hybrid)",
  "Remote",
]

const SALARY_RANGES = [
  "$90K - $120K",
  "$100K - $130K",
  "$110K - $140K",
  "$120K - $150K",
  "$130K - $165K",
  "$140K - $175K",
  "$150K - $190K",
  "$165K - $205K",
  "$180K - $230K",
  "$200K - $260K",
]

const EMPLOYMENT_PATTERN: JobType[] = [
  "Full-time",
  "Full-time",
  "Contract",
  "Freelance",
]

const LOGO_STYLES = [
  {
    icon: <PenTool aria-hidden className="size-5" strokeWidth={1.7} />,
    tint: "bg-[#1b1430] text-[#a78bfa]",
  },
  {
    icon: <Code2 aria-hidden className="size-5" strokeWidth={1.7} />,
    tint: "bg-[#101d31] text-[#60a5fa]",
  },
  {
    icon: <UserSearch aria-hidden className="size-5" strokeWidth={1.7} />,
    tint: "bg-[#2a1809] text-[#fb923c]",
  },
  {
    icon: <BrainCircuit aria-hidden className="size-5" strokeWidth={1.7} />,
    tint: "bg-[#0d241a] text-[#34d399]",
  },
]

function createGeneratedJob(index: number): Job {
  const employment = EMPLOYMENT_PATTERN[index % EMPLOYMENT_PATTERN.length]
  const logo = LOGO_STYLES[index % LOGO_STYLES.length]

  const badges: JobBadge[] = [
    {
      label: employment,
      tone: employment === "Full-time" ? "green" : "neutral",
    },
  ]

  if (index % 5 === 0) {
    badges.push({ label: "Easy Apply", tone: "green" })
  } else if (index % 5 === 2) {
    badges.push({ label: "Hybrid", tone: "neutral" })
  } else if (index % 5 === 4) {
    badges.push({ label: "Urgent", tone: "amber" })
  }

  return {
    id: `job-${index + BASE_JOBS.length + 1}`,
    title: `${SENIORITY[Math.floor(index / ROLE_TITLES.length) % SENIORITY.length]}${
      ROLE_TITLES[index % ROLE_TITLES.length]
    }`,
    company: COMPANIES[index % COMPANIES.length],
    location: LOCATIONS[index % LOCATIONS.length],
    salary: SALARY_RANGES[index % SALARY_RANGES.length],
    employment: [employment],
    badges,
    logo: logo.icon,
    logoTint: logo.tint,
  }
}

// 4 base mock jobs + 164 generated jobs = 42 pages of 4 results.
const GENERATED_JOB_COUNT = 164

export const JOBS: Job[] = [
  ...BASE_JOBS,
  ...Array.from({ length: GENERATED_JOB_COUNT }, (_, index) =>
    createGeneratedJob(index)
  ),
]

export const TYPE_COUNTS = JOBS.reduce<Record<JobType, number>>(
  (counts, job) => {
    for (const type of job.employment) {
      counts[type] += 1
    }

    return counts
  },
  { "Full-time": 0, Contract: 0, Freelance: 0 }
)
