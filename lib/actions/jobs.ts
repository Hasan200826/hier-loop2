import { UpdateJobInfo } from './jobs';


export const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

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
  isRemote: boolean
  status: string,
  applicants: number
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

// delete jobs by recruiter

export const deleteJob = async (deleteJobId: string) => {
  const res = await fetch(`${BASE_URL}/jobs/${deleteJobId}`, {
    method: "DELETE",
  })
  return await res.json()
}

// Update job data 

export const UpdateJobInf=async(jobId:string,UpdatedJobInfo:NewJob)=>{
  const res= await fetch(`${BASE_URL}/jobs/${jobId}`,{
    method:"PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(UpdatedJobInfo),

  })

}


