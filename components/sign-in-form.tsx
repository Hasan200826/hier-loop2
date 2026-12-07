"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"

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

export function SignInForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "")
    const password = String(formData.get("password") ?? "")

    try {
      const { error } = await authClient.signIn.email({ email, password })

      if (error) {
        setError(error.message ?? "Could not sign in.")
        return
      }

      router.push("/")
    } catch {
      setError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0d0d13]/90 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-white">
            Welcome back
          </h2>
          <p className="mt-1 text-xs text-white/40">
            Sign in to continue to hireloop.
          </p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#6c5ce7]/15 text-[#c4b5fd]">
          <Sparkles aria-hidden className="size-4" strokeWidth={1.8} />
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
          placeholder="Enter your password"
          autoComplete="current-password"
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
          {loading ? "Signing in..." : "Sign in"}
          {!loading ? (
            <ArrowRight aria-hidden className="size-4" strokeWidth={2} />
          ) : null}
        </Button>

        <p className="text-center text-xs text-white/40">
          New to hireloop?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-[#a78bfa] transition-colors hover:text-[#c4b5fd]"
          >
            Create an account
          </Link>
        </p>
      </form>
    </div>
  )
}
