import { BASE_URL, type NewJob } from "../actions/jobs"

/** A job as returned by the API (MongoDB document). */
export type SavedJob = NewJob & { _id: string }

export async function recruiterJobs(
  recruiterEmail: string
): Promise<SavedJob[]> {
  const res = await fetch(
    `${BASE_URL}/recruiter/${encodeURIComponent(recruiterEmail)}`,
    { cache: "no-store" }
  )

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  return res.json()
}

/** Fetches public jobs. An empty query returns every job. */
export async function getJobs(query = ""): Promise<SavedJob[]> {
  const search = query ? `?${query}` : ""
  const res = await fetch(`${BASE_URL}/jobs${search}`, { cache: "no-store" })

  if (!res.ok) {
    throw new Error(`Failed to load jobs (${res.status})`)
  }

  return res.json()
}


export const getJobsById =async(Jobid:string)=>{
  const res =await fetch(`${BASE_URL}/jobs/${Jobid}`)
  return await res.json()
}
