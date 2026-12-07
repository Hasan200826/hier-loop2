"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Bookmark,
  Briefcase,
  Building2,
  CreditCard,
  FileText,
  LayoutDashboard,
  LogOut,
  Plus,
  Settings,
  Users,
} from "lucide-react"
import { cn } from "cn"

import {
  useAuth,
  type AuthUser,
  type UserRole,
} from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

type NavItem = {
  label: string
  href: string
  icon: React.ElementType
  exact?: boolean
}

type RoleConfig = {
  consoleLabel?: string
  roleLabel: string
  badge?: string
  profilePosition: "top" | "bottom"
  showPostResume?: boolean
  showLogout?: boolean
  items: NavItem[]
}

const ROLE_CONFIG: Record<UserRole, RoleConfig> = {
  admin: {
    consoleLabel: "Admin Console",
    roleLabel: "Super Admin",
    profilePosition: "bottom",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard/admin",
        icon: LayoutDashboard,
        exact: true,
      },
      { label: "Users", href: "/dashboard/admin/users", icon: Users },
      {
        label: "Companies",
        href: "/dashboard/admin/companies",
        icon: Building2,
      },
      { label: "Jobs", href: "/dashboard/admin/jobs", icon: Briefcase },
      {
        label: "Payments",
        href: "/dashboard/admin/payments",
        icon: CreditCard,
      },
      { label: "Settings", href: "/dashboard/admin/settings", icon: Settings },
    ],
  },
  recruiter: {
    roleLabel: "Recruiter",
    badge: "Premium account",
    profilePosition: "top",
    items: [
      {
        label: "Dashboard",
        href: "/dashboard/recruiter",
        icon: LayoutDashboard,
        exact: true,
      },
      {
        label: "add job",
        href: "/dashboard/recruiter/add-job",
        icon: Plus,
        exact: true,
      },
      {
        label: "Manage Jobs",
        href: "/dashboard/recruiter/jobs",
        icon: Briefcase,
      },
      {
        label: "Applications",
        href: "/dashboard/recruiter/applications",
        icon: FileText,
      },
      {
        label: "Settings",
        href: "/dashboard/recruiter/settings",
        icon: Settings,
      },
    ],
  },
  "job-seeker": {
    roleLabel: "Professional Tier",
    profilePosition: "top",
    showPostResume: true,
    showLogout: true,
    items: [
      {
        label: "Dashboard",
        href: "/dashboard/job-seeker",
        icon: LayoutDashboard,
        exact: true,
      },
      {
        label: "Jobs",
        href: "/dashboard/job-seeker/jobs",
        icon: Briefcase,
      },
      {
        label: "Saved Jobs",
        href: "/dashboard/job-seeker/saved-jobs",
        icon: Bookmark,
      },
      {
        label: "Applications",
        href: "/dashboard/job-seeker/applications",
        icon: FileText,
      },
      {
        label: "Billing",
        href: "/dashboard/job-seeker/billing",
        icon: CreditCard,
      },
      {
        label: "Settings",
        href: "/dashboard/job-seeker/settings",
        icon: Settings,
      },
    ],
  },
}

const avatarGradients: Record<UserRole, string> = {
  admin: "from-[#2f9bff] to-[#6c5ce7]",
  recruiter: "from-[#ffb020] to-[#ff7a1a]",
  "job-seeker": "from-[#6c5ce7] to-[#2f9bff]",
}

function getInitials(name: string) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")

  return initials || "U"
}

function isLinkActive(pathname: string, item: NavItem) {
  return item.exact
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(`${item.href}/`)
}

function ProfileCard({ user, role }: { user: AuthUser; role: UserRole }) {
  const config = ROLE_CONFIG[role]

  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-semibold text-white",
          avatarGradients[role]
        )}
      >
        {getInitials(user.name)}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-white">{user.name}</p>
        <p className="truncate text-[11px] text-white/40">{config.roleLabel}</p>
        {config.badge ? (
          <span className="mt-1 inline-flex rounded-full bg-[#6c5ce7]/15 px-2 py-0.5 text-[10px] font-medium text-[#c4b5fd]">
            {config.badge}
          </span>
        ) : null}
      </div>
    </div>
  )
}

function DashboardSidebar({
  user,
  pathname,
}: {
  user: AuthUser
  pathname: string
}) {
  const { signOut } = useAuth()
  const config = ROLE_CONFIG[user.role]

  async function handleSignOut() {
    await signOut()
    toast.add({
      type: "success",
      title: "Signed out",
      description: "You have been signed out of hireloop.",
    })
  }

  return (
    <aside className="flex w-full shrink-0 flex-col gap-5 rounded-2xl border border-white/10 bg-[#0a0a0e] p-4 md:sticky md:top-24 md:min-h-[calc(100vh-7rem)] md:w-60 md:self-start">
      <div>
        <Link
          href="/"
          aria-label="hireloop home"
          className="inline-flex rounded-md text-xl font-semibold tracking-[-0.04em] focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
        >
          <span className="text-[#2f9bff]">hire</span>
          <span className="text-[#ff7a1a]">loop</span>
        </Link>
        {config.consoleLabel ? (
          <p className="mt-1 text-[11px] text-white/40">
            {config.consoleLabel}
          </p>
        ) : null}
      </div>

      {config.profilePosition === "top" ? (
        <ProfileCard user={user} role={user.role} />
      ) : null}

      <nav
        aria-label="Dashboard navigation"
        className="grid grid-cols-2 gap-1 sm:grid-cols-3 md:flex md:flex-col"
      >
        {config.items.map((item) => {
          const Icon = item.icon
          const active = isLinkActive(pathname, item)

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none",
                active
                  ? "bg-white/[0.06] text-white"
                  : "text-white/55 hover:bg-white/[0.04] hover:text-white"
              )}
            >
              {active ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-[#8b5cf6]"
                />
              ) : null}
              <Icon
                aria-hidden
                className={cn(
                  "size-4 shrink-0",
                  active ? "text-[#c4b5fd]" : "text-white/35"
                )}
                strokeWidth={1.7}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {config.profilePosition === "bottom" ? (
        <div className="mt-auto">
          <ProfileCard user={user} role={user.role} />
        </div>
      ) : null}

      {config.showPostResume || config.showLogout ? (
        <div className="mt-auto space-y-2 border-t border-white/10 pt-3">
          {config.showPostResume ? (
            <Button
              render={<Link href="/dashboard/job-seeker/resume" />}
              nativeButton={false}
              className="h-9 w-full rounded-lg bg-white text-xs font-medium text-[#0b0b10] hover:bg-white/90 focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
            >
              <Plus aria-hidden className="size-3.5" strokeWidth={2.2} />
              Post Resume
            </Button>
          ) : null}

          {config.showLogout ? (
            <button
              type="button"
              onClick={handleSignOut}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/55 transition-colors hover:bg-white/[0.04] hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
            >
              <LogOut aria-hidden className="size-4" strokeWidth={1.7} />
              Logout
            </button>
          ) : null}
        </div>
      ) : null}
    </aside>
  )
}

function DashboardSkeleton() {
  return (
    <div className="bg-[#07070a]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 md:flex-row md:gap-8">
        <div className="h-[420px] w-full shrink-0 animate-pulse rounded-2xl border border-white/10 bg-[#0a0a0e] md:w-60" />
        <div className="min-w-0 flex-1 animate-pulse rounded-2xl border border-white/10 bg-[#0d0d13] p-5 sm:p-6" />
      </div>
    </div>
  )
}

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const { user, isPending } = useAuth()

  if (isPending) {
    return <DashboardSkeleton />
  }

  if (!user) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#07070a] px-4 py-16">
        <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#0d0d13] p-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
          <h1 className="text-lg font-semibold tracking-tight text-white">
            Sign in to continue
          </h1>
          <p className="mt-1 text-sm text-white/45">
            You need to be signed in to open your dashboard.
          </p>
          <div className="mt-5 flex flex-col gap-2">
            <Button
              render={<Link href="/sign-in" />}
              nativeButton={false}
              className="h-10 w-full rounded-xl bg-[#6c5ce7] text-sm font-medium text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
            >
              Sign In
            </Button>
            <Button
              render={<Link href="/sign-up" />}
              nativeButton={false}
              variant="outline"
              className="h-10 w-full rounded-xl border-white/12 bg-transparent text-sm text-white/85 hover:bg-white/[0.06] hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 dark:border-white/12 dark:bg-transparent dark:hover:bg-white/[0.06]"
            >
              Create account
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[#07070a]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 md:flex-row md:gap-8">
        <DashboardSidebar user={user} pathname={pathname ?? ""} />
        <main className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-[#0d0d13] p-5 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
