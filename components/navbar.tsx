import Link from "next/link"

import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/jobs", label: "Browse Jobs" },
  { href: "/company", label: "Company" },
  { href: "/pricing", label: "Pricing" },
]

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#07070a] px-4 py-4 sm:px-6">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#111017] px-4 shadow-[0_12px_40px_rgba(0,0,0,0.35)] sm:px-6">
        <Link
          href="/"
          aria-label="hireloop home"
          className="shrink-0 text-xl font-semibold tracking-[-0.04em]"
        >
          <span className="text-[#2f9bff]">hire</span>
          <span className="text-[#ff7a1a]">loop</span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 text-sm text-[#8f8b9b] md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-white"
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
            className="px-3 text-[#a78bfa] hover:bg-white/5 hover:text-[#c4b5fd] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
          >
            Sign In
          </Button>
          <Button
            render={<Link href="/sign-up" />}
            size="lg"
            className="bg-[#6c5ce7] px-4 text-white hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}
