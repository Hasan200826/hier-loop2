import Link from "next/link"

const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Browse Jobs", href: "/jobs" },
      { label: "Companies", href: "/company" },
      { label: "Pricing", href: "/pricing" },
      { label: "Salary Insights", href: "/jobs" },
    ],
  },
  {
    title: "Navigation",
    links: [
      { label: "Home", href: "/" },
      { label: "Sign In", href: "/sign-in" },
      { label: "Create Account", href: "/sign-up" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Help Center", href: "/help" },
      { label: "Blog", href: "/blog" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
] as const

function FacebookIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4 fill-current">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z" />
    </svg>
  )
}

const socialLinks = [
  { label: "Facebook", href: "https://facebook.com", icon: FacebookIcon },
  { label: "X", href: "https://x.com", icon: XIcon },
  { label: "LinkedIn", href: "https://linkedin.com", icon: LinkedInIcon },
] as const

export function Footer() {
  return (
    <footer className="bg-[#08080c] px-6 pt-6 pb-10 text-white">
      <div className="mx-auto w-full max-w-[1120px]">
        <div
          aria-hidden
          className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent"
        />

        <div className="grid gap-10 pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-12">
          <div>
            <Link
              href="/"
              aria-label="hireloop home"
              className="inline-flex rounded-md text-2xl font-semibold tracking-[-0.04em] focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
            >
              <span className="text-[#2f9bff]">hire</span>
              <span className="text-[#ff7a1a]">loop</span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/45">
              The modern job platform built to connect talent with opportunity.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="grid size-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
                  >
                    <Icon />
                  </a>
                )
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-sm font-medium text-[#8b93ff]">
                  {column.title}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-white/45 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/[0.07] pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} hireloop. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href="/terms"
              className="transition-colors hover:text-white/70 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
            >
              Terms &amp; Policy
            </Link>
            <span aria-hidden className="text-white/15">
              ·
            </span>
            <Link
              href="/privacy"
              className="transition-colors hover:text-white/70 focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none"
            >
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
