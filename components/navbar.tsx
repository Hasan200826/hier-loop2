"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOut, Menu, X } from "lucide-react"
import { cn } from "cn"
import { authClient } from "@/lib/auth-client"
import { useAuth } from "@/components/auth-provider"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

export function Navbar() {
  const [open, setOpen] = React.useState(false)
  const [confirmSignOut, setConfirmSignOut] = React.useState(false)
  const { user, isPending, signOut } = useAuth()
  const pathname = usePathname()

  function close() {
    setOpen(false)
  }

  const {
    data: session,
    error, //error object
    refetch, //refetch the session
  } = authClient.useSession()
  const navLinks = [
    { href: "/jobs", label: "Browse Jobs" },
    { href: "/company", label: "Company" },
    { href: "/pricing", label: "Pricing" },
    { href: `/dashboard/${session?.user?.role}`, label: "Dashboard" },
  ]

  function requestSignOut() {
    close()
    setConfirmSignOut(true)
  }

  async function handleSignOut() {
    setConfirmSignOut(false)
    await signOut()
    toast.add({
      type: "success",
      title: "Signed out",
      description: "You have been signed out of hireloop.",
    })
  }

  React.useEffect(() => {
    if (!open) {
      return
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
      }
    }

    function onResize() {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setOpen(false)
      }
    }

    document.addEventListener("keydown", onKeyDown)
    window.addEventListener("resize", onResize)

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("resize", onResize)
    }
  }, [open])

  return (
    <AlertDialog open={confirmSignOut} onOpenChange={setConfirmSignOut}>
      <header className="sticky top-0 z-50 bg-[#07070a] px-4 py-4 sm:px-6">
        <div className="relative mx-auto w-full max-w-5xl">
          <div className="flex h-14 items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111017] px-4 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:px-6">
            <Link
              href="/"
              aria-label="hireloop home"
              className="shrink-0 rounded-md text-xl font-semibold tracking-[-0.04em] focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111017] focus-visible:outline-none"
            >
              <span className="text-[#2f9bff]">hire</span>
              <span className="text-[#ff7a1a]">loop</span>
            </Link>

            <div className="flex items-center gap-3 md:gap-7">
              <nav
                aria-label="Main navigation"
                className="hidden items-center gap-6 text-sm md:flex lg:gap-8"
              >
                {navLinks.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    pathname.startsWith(`${link.href}/`)

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-md transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none",
                        isActive ? "text-white" : "text-white/60"
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </nav>

              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="mr-1 hidden h-5 w-px bg-white/10 sm:block"
                />

                {isPending ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-9 w-44 animate-pulse rounded-lg bg-white/5 sm:block"
                  />
                ) : user ? (
                  <>
                    <p className="hidden max-w-[180px] truncate text-sm text-white/75 sm:block">
                      Welcome,{" "}
                      <span className="font-medium text-white">
                        {user.name}
                      </span>
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={requestSignOut}
                      className="hidden border-white/12 bg-transparent px-4 text-white/85 hover:bg-white/[0.06] hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 sm:inline-flex dark:border-white/12 dark:bg-transparent dark:hover:bg-white/[0.06]"
                    >
                      <LogOut
                        aria-hidden
                        className="size-4"
                        strokeWidth={1.8}
                      />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      render={<Link href="/sign-in" />}
                      nativeButton={false}
                      variant="ghost"
                      size="lg"
                      className="hidden px-3 text-[#a78bfa] hover:bg-white/5 hover:text-[#c4b5fd] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 sm:inline-flex"
                    >
                      Sign In
                    </Button>
                    <Button
                      render={<Link href="/sign-up" />}
                      nativeButton={false}
                      size="lg"
                      className="hidden bg-[#6c5ce7] px-4 text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 sm:inline-flex"
                    >
                      Sign Up
                    </Button>
                  </>
                )}

                <button
                  type="button"
                  aria-controls="mobile-menu"
                  aria-expanded={open}
                  aria-label={open ? "Close menu" : "Open menu"}
                  onClick={() => setOpen((value) => !value)}
                  className="grid size-9 place-items-center rounded-lg text-[#8f8b9b] transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none md:hidden"
                >
                  {open ? (
                    <X aria-hidden className="size-5" strokeWidth={1.75} />
                  ) : (
                    <Menu aria-hidden className="size-5" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>
          </div>

          {open && (
            <div
              id="mobile-menu"
              className="absolute inset-x-0 top-full z-50 mt-2 rounded-xl border border-white/10 bg-[#111017] p-2 shadow-[0_20px_60px_rgba(0,0,0,0.45)] motion-safe:animate-in motion-safe:duration-200 motion-safe:fade-in-0 motion-safe:slide-in-from-top-2 md:hidden"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col">
                {navLinks.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    pathname.startsWith(`${link.href}/`)

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={close}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-3 text-sm transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none",
                        isActive ? "text-white" : "text-white/60"
                      )}
                    >
                      {link.label}
                    </Link>
                  )
                })}
              </nav>

              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-2">
                {isPending ? (
                  <p className="px-3 py-2 text-sm text-white/40">
                    Loading account...
                  </p>
                ) : user ? (
                  <>
                    <p className="px-3 py-2 text-sm text-white/75">
                      Welcome,{" "}
                      <span className="font-medium text-white">
                        {user.name}
                      </span>
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      size="lg"
                      onClick={requestSignOut}
                      className="w-full border-white/12 bg-transparent text-white/85 hover:bg-white/[0.06] hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 dark:border-white/12 dark:bg-transparent dark:hover:bg-white/[0.06]"
                    >
                      <LogOut
                        aria-hidden
                        className="size-4"
                        strokeWidth={1.8}
                      />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      render={<Link href="/sign-in" onClick={close} />}
                      nativeButton={false}
                      variant="ghost"
                      size="lg"
                      className="w-full text-[#a78bfa] hover:bg-white/5 hover:text-[#c4b5fd] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
                    >
                      Sign In
                    </Button>
                    <Button
                      render={<Link href="/sign-up" onClick={close} />}
                      nativeButton={false}
                      size="lg"
                      className="w-full bg-[#6c5ce7] px-4 text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
                    >
                      Sign Up
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <AlertDialogContent className="border border-white/10 bg-[#0d0d13] text-white ring-0">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-[#6c5ce7]/15 text-[#c4b5fd]">
            <LogOut aria-hidden className="size-5" strokeWidth={1.8} />
          </AlertDialogMedia>
          <AlertDialogTitle className="text-white">
            Sign out of hireloop?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-white/55">
            You&apos;ll need to sign in again to access your account.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="border-white/10 bg-white/[0.02]">
          <AlertDialogCancel className="border-white/12 bg-transparent text-white/85 hover:bg-white/[0.06] hover:text-white dark:border-white/12 dark:bg-transparent dark:hover:bg-white/[0.06]">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleSignOut}
            className="bg-[#6c5ce7] text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
          >
            <LogOut aria-hidden className="size-4" strokeWidth={1.8} />
            Sign Out
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
