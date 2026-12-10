import Image from "next/image"
import Link from "next/link"
import {
  BriefcaseBusiness,
  ChartNoAxesColumn,
  MapPin,
  Search,
  Sparkles,
  Star,
  Users,
} from "lucide-react"

import globeImage from "@/images/globe.png"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const trendingSearches = ["Product Designer", "UI/UX Designer", "Web Developer"]

const stats = [
  { icon: BriefcaseBusiness, value: "50K", label: "Active Jobs" },
  { icon: ChartNoAxesColumn, value: "12K", label: "Companies" },
  { icon: Users, value: "2M", label: "Job Seekers" },
  { icon: Star, value: "97%", label: "Satisfaction Rate" },
]

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate min-h-[calc(100svh-5.5rem)] overflow-hidden bg-[#08080c] text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(98,78,255,0.28),transparent_55%),radial-gradient(ellipse_at_50%_120%,rgba(108,92,231,0.18),transparent_50%)]"
      />
      <div
        aria-hidden
        className="hero-stars pointer-events-none absolute inset-0 -z-10"
      />

      <div className="relative mx-auto flex min-h-[calc(100svh-5.5rem)] w-full max-w-[1120px] flex-col px-6 pt-12 sm:pt-16">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 text-[10px] font-medium tracking-[0.18em] text-white/55 uppercase sm:text-[11px]">
            <span
              aria-hidden
              className="h-px w-6 bg-gradient-to-r from-transparent to-white/25 sm:w-10"
            />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5">
              <span className="grid size-5 place-items-center rounded-full bg-[#ff7a1a]/15 text-[#ff8a2a]">
                <Sparkles className="size-3" strokeWidth={2} />
              </span>
              <span>
                <span className="text-[#ff9a4a]">50,000+</span> new jobs this
                month
              </span>
            </span>
            <span
              aria-hidden
              className="h-px w-6 bg-gradient-to-l from-transparent to-white/25 sm:w-10"
            />
          </div>

          <h1
            id="hero-heading"
            className="mt-7 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl"
          >
            Find Your Dream Job Today
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-pretty text-white/50 sm:text-[15px]">
            hireloop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>

          <form
            action="/jobs"
            role="search"
            className="mt-8 flex w-full max-w-2xl flex-col gap-2 rounded-2xl border border-white/10 bg-[#0b0b11]/90 p-2 shadow-[0_20px_60px_rgba(0,0,0,0.35)] sm:flex-row sm:items-center sm:rounded-full"
          >
            <div className="relative flex-1">
              <Search
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/35"
              />
              <label htmlFor="hero-search" className="sr-only">
                Job title, skill or company
              </label>
              <Input
                id="hero-search"
                name="search"
                placeholder="Job title, skill or company"
                className="h-11 rounded-xl border-0 bg-transparent pr-4 pl-10 text-sm text-white shadow-none placeholder:text-white/35 focus-visible:border-0 focus-visible:ring-0 sm:rounded-full dark:bg-transparent"
              />
            </div>

            <span
              aria-hidden
              className="hidden h-6 w-px shrink-0 bg-white/10 sm:block"
            />

            <div className="relative flex-1">
              <MapPin
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-white/35"
              />
              <label htmlFor="hero-location" className="sr-only">
                Location or Remote
              </label>
              <Input
                id="hero-location"
                name="job-location"
                placeholder="Location or Remote"
                className="h-11 rounded-xl border-0 bg-transparent pr-4 pl-10 text-sm text-white shadow-none placeholder:text-white/35 focus-visible:border-0 focus-visible:ring-0 sm:rounded-full dark:bg-transparent"
              />
            </div>

            <Button
              type="submit"
              size="icon-lg"
              className="size-11 shrink-0 self-end rounded-xl bg-[#6c5ce7] text-white shadow-[0_0_24px_rgba(108,92,231,0.35)] hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 sm:self-auto sm:rounded-full"
            >
              <Search aria-hidden className="size-4" strokeWidth={2.25} />
              <span className="sr-only">Search jobs</span>
            </Button>
          </form>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[11px]">
            <span className="text-white/35">Trending Position</span>
            {trendingSearches.map((search) => (
              <Link
                key={search}
                href={`/jobs?search=${encodeURIComponent(search)}`}
                className="rounded-full border border-white/10 bg-white/[0.025] px-3 py-1 text-white/55 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              >
                {search}
              </Link>
            ))}
          </div>
        </div>

        <div className="relative mt-12 flex flex-1 flex-col sm:mt-16">
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 h-40 w-[72%] -translate-x-1/2 rounded-full bg-[#6c5ce7]/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 h-[80vw] w-screen -translate-x-1/2 overflow-hidden"
          >
            <Image
              src={globeImage}
              alt=""
              className="absolute top-[-55vw] left-1/2 w-screen max-w-none -translate-x-1/2 brightness-[0.72] select-none"
            />
          </div>
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 left-1/2 h-[80vw] w-screen -translate-x-1/2 bg-[linear-gradient(to_bottom,transparent_0%,rgba(5,5,9,0.18)_10%,rgba(5,5,9,0.42)_45%,rgba(5,5,9,0.65)_100%)]"
          />

          <div className="relative z-10 flex flex-1 flex-col items-center px-2 pt-24 text-center sm:pt-36">
            <p className="max-w-2xl text-lg leading-snug font-medium text-balance text-white/80 sm:text-2xl">
              Assisting over 15,000 job seekers
              <br className="hidden sm:block" /> find their dream positions.
            </p>

            <div className="mt-12 grid w-full max-w-6xl grid-cols-2 gap-3 pb-10 sm:mt-auto sm:grid-cols-4 sm:gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon

                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/[0.08] bg-[#0b0b0f]/80 p-4 text-left backdrop-blur-sm"
                  >
                    <Icon
                      aria-hidden
                      className="size-4 text-white/45"
                      strokeWidth={1.5}
                    />
                    <p className="mt-6 text-2xl font-semibold tracking-tight text-white">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] text-white/45">
                      {stat.label}
                    </p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
