"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import LOGO from "@/images/logo.png"


const navLinks = [
  { href: "/jobs", label: "Browse Jobs" },
  { href: "/company", label: "Company" },
  { href: "/pricing", label: "Pricing" },
]

export function Navbar() {
  const [open, setOpen] = React.useState(false)

  function close() {
    setOpen(false)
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
    <header className="sticky top-0 z-50 bg-[#07070a] px-4 py-4 sm:px-6">
      <div className="relative mx-auto w-full max-w-5xl">
        <div className="flex h-14 items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111017] px-4 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:px-6">
          <Link
            href="/"
            aria-label="hireloop home"
            className="shrink-0 py-4 rounded-md text-xl font-semibold tracking-[-0.04em] focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#111017] focus-visible:outline-none"
          >
            <Image src={LOGO} alt="HireLoop"/>
          </Link>

          <div className="flex items-center gap-3 md:gap-7">
            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-6 text-sm text-[#8f8b9b] md:flex lg:gap-8"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="mr-1 hidden h-5 w-px bg-white/10 sm:block"
              />
              <Button
                render={<Link href="/sign-in" />}
                variant="ghost"
                size="lg"
                className="hidden px-3 text-[#a78bfa] hover:bg-white/5 hover:text-[#c4b5fd] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 sm:inline-flex"
              >
                Sign In
              </Button>
              <Button
                render={<Link href="/sign-up" />}
                size="lg"
                className="hidden bg-[#6c5ce7] px-4 text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 sm:inline-flex"
              >
                Get Started
              </Button>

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
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="rounded-lg px-3 py-3 text-sm text-[#8f8b9b] transition-colors hover:bg-white/5 hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-2">
              <Button
                render={<Link href="/sign-in" onClick={close} />}
                variant="ghost"
                size="lg"
                className="w-full text-[#a78bfa] hover:bg-white/5 hover:text-[#c4b5fd] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
              >
                Sign In
              </Button>
              <Button
                render={<Link href="/sign-up" onClick={close} />}
                size="lg"
                className="w-full bg-[#6c5ce7] px-4 text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
