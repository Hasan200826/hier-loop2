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
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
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

function SidebarAvatar({ user, role }: { user: AuthUser; role: UserRole }) {
  const config = ROLE_CONFIG[role]
  const label = `${user.name} · ${config.roleLabel}${
    config.badge ? ` · ${config.badge}` : ""
  }`

  return (
    <div
      role="img"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-semibold text-white ring-2 ring-white/10",
        avatarGradients[role]
      )}
    >
      {getInitials(user.name)}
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
    <Sidebar
      collapsible="offcanvas"
      className="border-transparent md:absolute md:inset-y-0 md:h-full md:[&_[data-slot=sidebar-inner]]:m-2 md:[&_[data-slot=sidebar-inner]]:size-[calc(100%_-_1rem)] md:[&_[data-slot=sidebar-inner]]:overflow-hidden md:[&_[data-slot=sidebar-inner]]:rounded-xl md:[&_[data-slot=sidebar-inner]]:border md:[&_[data-slot=sidebar-inner]]:border-white/5"
    >
      <SidebarHeader className="items-center px-0 pt-3 pb-1">
        <Link
          href="/"
          aria-label="hireloop home"
          title={
            config.consoleLabel
              ? `hireloop · ${config.consoleLabel}`
              : "hireloop"
          }
          className="grid size-10 place-items-center rounded-xl bg-[#2f6bff] text-white shadow-[0_8px_24px_rgba(47,107,255,0.35)] transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
        >
          <Briefcase aria-hidden className="size-5" strokeWidth={2} />
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="items-center px-0 py-1">
          <SidebarGroupContent>
            <SidebarMenu className="items-center gap-1.5">
              {config.items.map((item) => {
                const Icon = item.icon
                const active = isLinkActive(pathname, item)

                return (
                  <SidebarMenuItem
                    key={item.href}
                    className="flex w-full justify-center"
                  >
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      aria-current={active ? "page" : undefined}
                      aria-label={item.label}
                      title={item.label}
                      className={cn(
                        "h-10 w-full justify-start gap-3 rounded-xl px-3 text-sm md:w-10 md:justify-center md:gap-0 md:px-0",
                        active
                          ? "bg-white/10 font-medium text-white"
                          : "text-white/45 hover:bg-white/[0.06] hover:text-white"
                      )}
                    >
                      <Icon
                        aria-hidden
                        className={cn(
                          "shrink-0",
                          active ? "text-white" : "text-white/45"
                        )}
                        strokeWidth={1.8}
                      />
                      <span className="truncate md:hidden">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="items-center gap-2 px-0 pt-2 pb-3">
        {config.showPostResume ? (
          <Button
            render={<Link href="/dashboard/job-seeker/resume" />}
            nativeButton={false}
            aria-label="Post Resume"
            title="Post Resume"
            className="h-10 w-full justify-start gap-3 rounded-xl bg-white px-3 text-xs font-medium text-[#0b0b10] hover:bg-white/90 md:w-10 md:justify-center md:px-0"
          >
            <Plus aria-hidden className="size-4" strokeWidth={2.2} />
            <span className="md:hidden">Post Resume</span>
          </Button>
        ) : null}

        {config.showLogout ? (
          <SidebarMenu className="w-full">
            <SidebarMenuItem className="flex w-full justify-center">
              <SidebarMenuButton
                type="button"
                onClick={handleSignOut}
                aria-label="Logout"
                title="Logout"
                className="h-10 w-full justify-start gap-3 rounded-xl px-3 text-sm text-white/45 hover:bg-white/[0.06] hover:text-white md:w-10 md:justify-center md:gap-0 md:px-0"
              >
                <LogOut
                  aria-hidden
                  className="shrink-0 text-white/45"
                  strokeWidth={1.8}
                />
                <span className="truncate md:hidden">Logout</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        ) : null}

        <div className="flex w-full justify-center pt-1">
          <SidebarAvatar user={user} role={user.role} />
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}

function DashboardSkeleton() {
  return (
    <div className="bg-[#07070a] px-4 py-6 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100svh_-_8.5rem)] w-full max-w-7xl gap-2 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d13] p-2">
        <div className="w-14 shrink-0 animate-pulse rounded-xl bg-[#121216]" />
        <div className="min-w-0 flex-1 animate-pulse rounded-xl bg-white/[0.02]" />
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
    <div className="bg-[#07070a] px-4 py-6 sm:px-6">
      <SidebarProvider
        className="relative mx-auto flex min-h-[calc(100svh_-_8.5rem)] w-full max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d13]"
        style={
          {
            "--sidebar-width": "4.5rem",
            "--sidebar": "#121216",
            "--sidebar-foreground": "#ffffff",
            "--sidebar-border": "rgba(255,255,255,0.06)",
            "--sidebar-accent": "rgba(255,255,255,0.08)",
            "--sidebar-accent-foreground": "#ffffff",
            "--sidebar-ring": "#8b5cf6",
          } as React.CSSProperties
        }
      >
        <DashboardSidebar user={user} pathname={pathname ?? ""} />
        <SidebarInset className="bg-[#0d0d13]">
          <div className="flex items-center px-3 pt-3 sm:px-4 sm:pt-4">
            <SidebarTrigger className="text-white/50 hover:bg-white/[0.06] hover:text-white" />
          </div>
          <div className="min-w-0 flex-1 px-4 pt-2 pb-5 sm:px-6 sm:pt-3 sm:pb-6">
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}
