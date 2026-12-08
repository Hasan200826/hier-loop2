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
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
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
        href: "/dashboard/recruiter/manage-jobs",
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

function ProfileCard({
  user,
  role,
  className,
}: {
  user: AuthUser
  role: UserRole
  className?: string
}) {
  const config = ROLE_CONFIG[role]

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3",
        className
      )}
    >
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
  const showFooter =
    config.profilePosition === "bottom" ||
    config.showPostResume ||
    config.showLogout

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
      collapsible="icon"
      className="border-white/10 md:absolute md:inset-y-0 md:h-full"
    >
      <SidebarHeader className="gap-2 p-3 group-data-[collapsible=icon]:p-2">
        <Link
          href="/"
          aria-label="hireloop home"
          className="flex items-center gap-2.5 rounded-lg px-1 py-0.5 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#2f6bff] text-white shadow-[0_8px_24px_rgba(47,107,255,0.35)] group-data-[collapsible=icon]:size-8">
            <Briefcase aria-hidden className="size-4" strokeWidth={2} />
          </span>
          <span className="min-w-0 group-data-[collapsible=icon]:hidden">
            <span className="block text-sm font-semibold tracking-[-0.03em]">
              <span className="text-[#2f9bff]">hire</span>
              <span className="text-[#ff7a1a]">loop</span>
            </span>
            <span className="block truncate text-[11px] text-white/40">
              {config.consoleLabel ?? config.roleLabel}
            </span>
          </span>
        </Link>

        {config.profilePosition === "top" ? (
          <ProfileCard
            user={user}
            role={user.role}
            className="group-data-[collapsible=icon]:hidden"
          />
        ) : null}
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup className="px-3 py-1 group-data-[collapsible=icon]:px-2">
          <SidebarGroupLabel className="px-2 text-[11px] font-medium text-white/35">
            Platform
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {config.items.map((item) => {
                const Icon = item.icon
                const active = isLinkActive(pathname, item)

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      aria-current={active ? "page" : undefined}
                      tooltip={item.label}
                      className={cn(
                        "relative h-9 gap-3 rounded-lg px-3 text-sm",
                        active
                          ? "bg-white/[0.06] font-medium text-white"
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
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {showFooter ? (
        <SidebarFooter className="gap-2 p-3 group-data-[collapsible=icon]:px-2">
          {config.profilePosition === "bottom" ? (
            <ProfileCard
              user={user}
              role={user.role}
              className="group-data-[collapsible=icon]:hidden"
            />
          ) : null}

          {config.showPostResume ? (
            <Button
              render={<Link href="/dashboard/job-seeker/resume" />}
              nativeButton={false}
              className="h-9 w-full rounded-lg bg-white text-xs font-medium text-[#0b0b10] group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:p-0 hover:bg-white/90 focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
            >
              <Plus aria-hidden className="size-3.5" strokeWidth={2.2} />
              <span className="group-data-[collapsible=icon]:hidden">
                Post Resume
              </span>
            </Button>
          ) : null}

          {config.showLogout ? (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  type="button"
                  onClick={handleSignOut}
                  tooltip="Logout"
                  className="h-9 gap-3 rounded-lg px-3 text-sm text-white/55 hover:bg-white/[0.04] hover:text-white"
                >
                  <LogOut
                    aria-hidden
                    className="size-4 shrink-0 text-white/35"
                    strokeWidth={1.7}
                  />
                  <span className="truncate">Logout</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          ) : null}
        </SidebarFooter>
      ) : null}

      <SidebarRail />
    </Sidebar>
  )
}

function DashboardSkeleton() {
  return (
    <div className="bg-[#07070a] px-4 py-6 sm:px-6">
      <div className="mx-auto flex min-h-[calc(100svh_-_8.5rem)] w-full max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d13]">
        <div className="w-64 shrink-0 animate-pulse border-r border-white/10 bg-[#0a0a0e]" />
        <div className="min-w-0 flex-1 animate-pulse" />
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
      <style>{`
        [data-slot="sidebar"][data-mobile="true"] {
          --sidebar: #0a0a0e;
          --sidebar-foreground: #ffffff;
          --sidebar-border: rgba(255, 255, 255, 0.1);
          --sidebar-accent: rgba(255, 255, 255, 0.06);
          --sidebar-accent-foreground: #ffffff;
          --sidebar-ring: #8b5cf6;
          border-color: rgba(255, 255, 255, 0.1);
          background-color: #0a0a0e;
        }
      `}</style>
      <SidebarProvider
        className="relative mx-auto flex min-h-[calc(100svh_-_8.5rem)] w-full max-w-7xl overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d13]"
        style={
          {
            "--sidebar-width": "16rem",
            "--sidebar": "#0a0a0e",
            "--sidebar-foreground": "#ffffff",
            "--sidebar-border": "rgba(255,255,255,0.1)",
            "--sidebar-accent": "rgba(255,255,255,0.06)",
            "--sidebar-accent-foreground": "#ffffff",
            "--sidebar-ring": "#8b5cf6",
          } as React.CSSProperties
        }
      >
        <DashboardSidebar user={user} pathname={pathname ?? ""} />
        <SidebarInset className="min-w-0 bg-[#0d0d13]">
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
