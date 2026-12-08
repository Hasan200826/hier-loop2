const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export type JobFrequency = "year" | "month" | "hour"

/** Shape the API expects when a job is created. */
export type NewJob = {
  "job-title": string
  "company-name": string
  "job-category": string
  "job-location": string
  deadline: string
  "min-salary": string
  "max-salary": string
  frequency: JobFrequency
  responsibilities: string
  qualifications: string
  "job-type": string
  remote: boolean
  recruiterEmail: string
}

/** A job as returned by the API (MongoDB document). */
export type SavedJob = NewJob & { _id: string }

export const createJob = async (data: NewJob) => {
  const res = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })

  if (!res.ok) {
    throw new Error(`Failed to create job (${res.status})`)
  }

  return res.json()
}

// get jobs for recruiter

export const recruiterJobs = async (
  recruiterEmail: string
): Promise<SavedJob[]> => {
  const res = await fetch(
    `${BASE_URL}/recruiter/${encodeURIComponent(recruiterEmail)}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  return res.json()
}
