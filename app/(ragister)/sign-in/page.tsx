import type { Metadata } from "next"
import { CircleCheck, Sparkles } from "lucide-react"

import { SignInForm } from "@/components/sign-in-form"

export const metadata: Metadata = {
  title: "Sign in | hireloop",
  description:
    "Sign in to your hireloop account to track applications, saved roles, and new opportunities.",
}

const benefits = [
  "Pick up right where you left off",
  "Track applications and saved roles",
  "Secure access across every device",
]

export default function SignInPage() {
  return (
    <section className="relative isolate min-h-[calc(100svh-5.5rem)] overflow-hidden bg-[#08080c] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_20%_0%,rgba(98,78,255,0.22),transparent_55%),radial-gradient(ellipse_at_80%_100%,rgba(255,122,26,0.08),transparent_45%)]"
      />
      <div
        aria-hidden
        className="hero-stars pointer-events-none absolute inset-0 -z-10"
      />

      <div className="relative mx-auto grid min-h-[calc(100svh-5.5rem)] w-full max-w-5xl items-center gap-10 px-6 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-16">
        <div className="hidden lg:block">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-[#a78bfa] uppercase">
            <Sparkles aria-hidden className="size-3.5" strokeWidth={1.8} />
            Welcome back
          </span>

          <h1 className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-balance xl:text-5xl">
            Your next opportunity is waiting.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-pretty text-white/45">
            Sign in to keep exploring curated roles, revisit your saved jobs,
            and stay on top of every application — all from one place.
          </p>

          <ul className="mt-8 space-y-3">
            {benefits.map((benefit) => (
              <li
                key={benefit}
                className="flex items-center gap-3 text-sm text-white/65"
              >
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[#6c5ce7]/15 text-[#c4b5fd]">
                  <CircleCheck
                    aria-hidden
                    className="size-3.5"
                    strokeWidth={2}
                  />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <p className="mt-10 border-t border-white/10 pt-5 text-[11px] text-white/35">
            Built for job seekers, recruiters, and platform admins.
          </p>
        </div>

        <div className="mx-auto w-full max-w-md">
          <SignInForm />
        </div>
      </div>
    </section>
  )
}
