"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

import { Button } from "@/components/ui/button"

type JobSearchBarProps = {
  defaultValue?: string
}

export function JobSearchBar({ defaultValue = "" }: JobSearchBarProps) {
  const router = useRouter()

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);
  const data = Object.fromEntries(formData.entries());

  console.log(data);

  const query = new URLSearchParams();

  query.set("search", String(data.search ?? ""));

  router.push(`/jobs?${query.toString()}`);
}

  return (
    <form
      role="search"
      onSubmit={handleSearch}
      className="flex flex-col gap-2 rounded-xl border border-white/[0.06] bg-[#111117] p-2 sm:flex-row sm:items-center"
    >
      <div className="relative flex-1">
        <Search
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/30"
          strokeWidth={1.8}
        />
        <input
          type="search"
          name="search"
          defaultValue={defaultValue}
          aria-label="Search jobs"
          placeholder="Search by job title, keywords..."
          className="h-10 w-full rounded-lg border border-transparent bg-transparent pr-3 pl-9 text-sm text-white placeholder:text-white/30 focus-visible:border-[#8b5cf6]/40 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/20 focus-visible:outline-none"
        />
      </div>

      <Button
        type="submit"
        className="h-9 shrink-0 rounded-lg bg-white px-5 text-xs font-semibold text-[#0b0b10] hover:bg-white/90 focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
      >
        Search Jobs
      </Button>
    </form>
  )
}
