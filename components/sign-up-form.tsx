"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  ArrowRight,
  Building,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react"
import { cn } from "cn"
import { type UserRole } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"
import { toast } from "@/components/ui/toast"

const roles = [
  {
    id: "job-seeker",
    label: "Job Seeker",
    description: "Find your next role",
    icon: UserRound,
  },
  {
    id: "recruiter",
    label: "Recruiter",
    description: "Hire talent",
    icon: Building,
  },
  {
    id: "admin",
    label: "Admin",
    description: "Manage platform",
    icon: ShieldCheck,
  },
] as const

type FieldProps = React.ComponentProps<"input"> & {
  label: string
  icon: React.ElementType
  action?: React.ReactNode
}

function Field({
  label,
  icon: Icon,
  id,
  action,
  className,
  ...props
}: FieldProps) {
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
          className={cn(
            "h-11 rounded-xl border-white/10 bg-white/[0.03] pl-10 text-sm text-white placeholder:text-white/30 focus-visible:border-[#8b5cf6]/60 focus-visible:ring-[#8b5cf6]/20 dark:bg-white/[0.03]",
            action && "pr-11",
            className
          )}
          {...props}
        />
        {action ? (
          <div className="absolute inset-y-0 right-1.5 flex items-center">
            {action}
          </div>
        ) : null}
      </div>
    </div>
  )
}

export interface User {
  id: string
  name: string
  email: string
  emailVerified: boolean
  createdAt: Date
  updatedAt: Date
  role: UserRole
}

export function SignUpForm() {
  const router = useRouter()
  const [role, setRole] = React.useState<UserRole>("job-seeker")
  const [showPassword, setShowPassword] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    const { error } = await authClient.signUp.email({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
      role,
    })

    if (error) {
      setError(error.message ?? "Could not create your account. Try again.")
      setLoading(false)
      return
    }

    toast.add({
      type: "success",
      title: "Account created",
      description: "Welcome to hireloop! Taking you to the home page...",
    })

    setTimeout(() => {
      router.push("/")
    }, 1500)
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
          <legend className="text-[11px] font-medium text-white/70">
            Role
          </legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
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
                    onChange={() => setRole(item.id)}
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
            id="name"
            name="name"
            label="Name"
            icon={UserRound}
            type="text"
            placeholder="Jane Cooper"
            autoComplete="name"
            required
          />

          <Field
            id="email"
            name="email"
            label="Email"
            icon={Mail}
            type="email"
            placeholder="jane@company.com"
            autoComplete="email"
            required
          />

          <Field
            id="password"
            name="password"
            label="Password"
            icon={Lock}
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            autoComplete="new-password"
            minLength={8}
            required
            action={
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
                onClick={() => setShowPassword((value) => !value)}
                className="grid size-8 place-items-center rounded-lg text-white/40 transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
              >
                {showPassword ? (
                  <EyeOff aria-hidden className="size-4" strokeWidth={1.75} />
                ) : (
                  <Eye aria-hidden className="size-4" strokeWidth={1.75} />
                )}
              </button>
            }
          />
        </div>

        {error ? (
          <p
            role="alert"
            className="rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-[11px] text-red-200"
          >
            {error}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-xl bg-[#6c5ce7] text-sm font-medium text-white shadow-[0_0_28px_rgba(108,92,231,0.3)] hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
        >
          {loading ? "Creating account..." : "Create account"}
          {!loading ? (
            <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
          ) : null}
        </Button>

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
