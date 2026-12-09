import { getJobs } from "@/lib/api/jobs"
import React from "react"

const BrowesPage = async ({ searchParams }) => {
  const seach = await searchParams
  const query = new URLSearchParams(seach).toString()
  console.log(query)
  const jobs = await getJobs(query)
  console.log(jobs)
  return <div className="">
       {
        jobs.map((job)=><h1 key={job._id}>{job['job-title']}</h1>)
       }
    </div>
}

export default BrowesPage
