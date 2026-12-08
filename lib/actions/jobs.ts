import { JobPost } from "@/components/recruiter/job-row"


const BASE_URL= process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"


export const createJob = async (data:JobPost)=>{
  const res =await fetch(`${BASE_URL}/jobs`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify(data)
  })
  return res.json()
}

// get jobs for recruter

export const recruiterJobs = async(recruiterEmail:string)=>{
  const res = await fetch(`${BASE_URL}/recruiter/{recruiterEmail}`)
  return await res.json()
}

