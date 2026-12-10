"use client"

import { SlidersHorizontal } from "lucide-react"
import { useRouter, useSearchParams } from "next/navigation"
import { title } from "process"
import React from "react"

export type JobFilter = {
  label: string
  value: string
  checked?: boolean
}

export type JobFilterGroup = {
  title: string
  name: string
  type?: "radio" | "checkbox"
  options: JobFilter[]
}

type JobFiltersProps = {
  filters: JobFilterGroup[]
}

export function JobFilters({ filters }: JobFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const handlecheCkboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked, type } = e.target

    const query = new URLSearchParams(searchParams.toString())

    if (type === "checkbox") {
      query.set(name, String(checked))
    } else {
      if (value === "all") {
        query.delete(name)
      } else {
        query.set(name, value)
      }
    }

    router.push(`/jobs?${query.toString()}`)
  }
  return (
    <aside className="h-fit rounded-xl border border-white/[0.06] bg-[#111117] p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">Filters</h2>
        <SlidersHorizontal
          aria-hidden
          className="size-4 text-white/30"
          strokeWidth={1.8}
        />
      </div>

      {filters.map((group) => (
        <div
          key={group.name}
          className="mt-4 border-t border-white/[0.06] pt-4"
        >
          <h3 className="text-[11px] font-medium text-white/45">
            {group.title}
          </h3>

          <ul className="mt-3 space-y-2.5">
            {group.options.map((option) => (
              <li key={option.label}>
                <label className="flex cursor-default items-center gap-2.5 text-xs text-white/60">
                  <input
                    type={group.type === "checkbox" ? "checkbox" : "radio"}
                    name={group.name}
                    value={option.value}
                    onChange={handlecheCkboxChange}
                    defaultChecked={option.checked}
                    className="size-3.5 shrink-0 accent-[#6c5ce7]"
                  />
                  <span className="flex-1">{option.label}</span>
                </label>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </aside>
  )
}
