// get jobs for recruiter

import { BASE_URL, NewJob } from "../actions/jobs"
/** A job as returned by the API (MongoDB document). */
export type SavedJob = NewJob & { _id: string }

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


// get jobs
export const getJobs=async(query:string)=>{
  const res=await fetch(`${BASE_URL}/jobs?${query}`)
  return await res.json()
}