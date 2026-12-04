"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRight,
  Building,
  Check,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const roles = [
  {
    id: "seeker",
    label: "Job Seeker",
    description: "Find your next role",
    icon: UserRound,
  },
  {
    id: "recruiter",
    label: "Recruiter",
    description: "Hire exceptional talent",
    icon: Building,
  },
  {
    id: "admin",
    label: "Admin Console",
    description: "Manage your workspace",
    icon: ShieldCheck,
  },
] as const

type RoleId = (typeof roles)[number]["id"]

type FieldProps = React.ComponentProps<"input"> & {
  label: string
  icon: React.ElementType
}

function Field({ label, icon: Icon, id, ...props }: FieldProps) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-[11px] font-medium text-white/70">
        {label}
      </label>
      <div className="relative">
        <Icon
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-white/30"
          strokeWidth={1.6}
        />
        <Input
          id={id}
          className="h-11 rounded-xl border-white/10 bg-white/[0.03] pl-10 text-sm text-white placeholder:text-white/30 focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-white/[0.03]"
          {...props}
        />
      </div>
    </div>
  )
}

export function SignUpForm() {
  const [role, setRole] = React.useState<RoleId>("seeker")
  const [submitted, setSubmitted] = React.useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    const fromdata = new FormData(event.currentTarget)
    const data = Object.fromEntries(fromdata.entries())
    console.log(data)
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0d13]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Create your account
          </h2>
          <p className="mt-1 text-xs text-white/40">
            Choose how you want to use hireloop.
          </p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#6c5ce7]/15 text-[#c4b5fd]">
          <Sparkles aria-hidden className="size-4" strokeWidth={1.8} />
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <fieldset>
          <legend className="sr-only">Account type</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {roles.map((item) => {
              const Icon = item.icon
              const selected = role === item.id

              return (
                <label key={item.id} className="group relative cursor-pointer">
                  <input
                    type="radio"
                    name="role"
                    value={item.id}
                    checked={selected}
                    onChange={() => {
                      setRole(item.id)
                      setSubmitted(false)
                    }}
                    className="peer sr-only"
                  />
                  <div
                    className={cn(
                      "h-full rounded-xl border p-3 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#8b5cf6]/50 peer-focus-visible:outline-none",
                      selected
                        ? "border-[#6c5ce7] bg-[#6c5ce7]/15 text-white"
                        : "border-white/10 bg-white/[0.02] text-white/55 group-hover:border-white/20 group-hover:bg-white/[0.04]"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Icon
                        aria-hidden
                        className={cn(
                          "size-4",
                          selected ? "text-[#c4b5fd]" : "text-white/35"
                        )}
                        strokeWidth={1.6}
                      />
                      <span
                        className={cn(
                          "grid size-4 place-items-center rounded-full border transition-colors",
                          selected
                            ? "border-[#8b5cf6] bg-[#8b5cf6]"
                            : "border-white/15"
                        )}
                      >
                        {selected ? (
                          <Check
                            aria-hidden
                            className="size-2.5 text-white"
                            strokeWidth={3}
                          />
                        ) : null}
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-medium">{item.label}</p>
                    <p className="mt-0.5 text-[10px] leading-tight text-white/35">
                      {item.description}
                    </p>
                  </div>
                </label>
              )
            })}
          </div>
        </fieldset>

        <div className="space-y-4">
          <Field
            id="full-name"
            name="name"
            label="Full name"
            icon={UserRound}
            placeholder="Jane Cooper"
            autoComplete="name"
            required
          />
          <Field
            id="email"
            name="email"
            label="Email address"
            icon={Mail}
            type="email"
            placeholder="jane@company.com"
            autoComplete="email"
            required
          />

          {role === "recruiter" ? (
            <Field
              id="company"
              name="company"
              label="Company name"
              icon={Building}
              placeholder="Acme Inc."
              autoComplete="organization"
              required
            />
          ) : null}

          {role === "admin" ? (
            <Field
              id="admin-code"
              name="adminCode"
              label="Admin access code"
              icon={ShieldCheck}
              type="password"
              placeholder="Enter your access code"
              autoComplete="one-time-code"
              required
            />
          ) : null}

          <Field
            id="password"
            name="password"
            label="Password"
            icon={Lock}
            type="password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>

        <label className="flex items-start gap-2.5 text-[11px] leading-relaxed text-white/45">
          <input
            type="checkbox"
            name="terms"
            required
            className="mt-0.5 size-3.5 shrink-0 rounded border-white/20 bg-transparent accent-[#6c5ce7]"
          />
          <span>
            I agree to the{" "}
            <Link
              href="/terms"
              className="text-[#a78bfa] transition-colors hover:text-[#c4b5fd]"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="text-[#a78bfa] transition-colors hover:text-[#c4b5fd]"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <Button
          type="submit"
          className="h-11 w-full rounded-xl bg-[#6c5ce7] text-sm font-medium text-white shadow-[0_0_28px_rgba(108,92,231,0.3)] hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
        >
          Create account
          <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
        </Button>

        {submitted ? (
          <p
            role="status"
            className="rounded-lg border border-[#6c5ce7]/25 bg-[#6c5ce7]/10 px-3 py-2 text-[11px] text-[#c4b5fd]"
          >
            Thanks! Your account details are ready.
          </p>
        ) : null}

        <p className="text-center text-xs text-white/40">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-[#a78bfa] transition-colors hover:text-[#c4b5fd]"
          >
            Sign in
          </Link>
        </p>
      </form>
    </div>
  )
}
