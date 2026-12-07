import Image from "next/image"
import Link from "next/link"

import ctaBg from "@/images/cta-bg.png"
import { Button } from "@/components/ui/button"

export function Cta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-[#05060a] px-6 py-20 text-white sm:py-24 lg:py-28"
    >
      <Image
        src={ctaBg}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-20 object-cover object-top"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_62%_55%_at_50%_-6%,rgba(99,102,241,0.85),rgba(79,70,229,0.45)_42%,transparent_72%)] mix-blend-screen"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_95%_65%_at_50%_8%,rgba(59,130,246,0.34),transparent_68%)] mix-blend-screen"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_36%_28%_at_50%_0%,rgba(139,92,246,0.55),transparent_72%)] mix-blend-screen"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-[#05060a] via-[#05060a]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto flex min-h-[420px] w-full max-w-[1120px] flex-col items-center justify-center text-center sm:min-h-[480px]">
        <h2
          id="cta-heading"
          className="w-full max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-balance text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.1]"
        >
          Your next role is
          <br className="hidden sm:block" /> already looking for you
        </h2>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-pretty text-white/55 sm:text-[15px]">
          Build a profile in three minutes. The matches start arriving tomorrow
          morning.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Button
            render={<Link href="/sign-up" />}
            nativeButton={false}
            size="lg"
            className="h-11 rounded-xl bg-white px-6 text-sm font-medium text-[#0b0b10] hover:bg-white/90 focus-visible:border-white/50 focus-visible:ring-white/20"
          >
            Create a free account
          </Button>
          <Button
            render={<Link href="/pricing" />}
            nativeButton={false}
            variant="outline"
            size="lg"
            className="h-11 rounded-xl border-white/12 bg-[#1a1a24]/80 px-6 text-sm font-medium text-white/85 hover:bg-white/[0.08] hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 dark:border-white/12 dark:bg-[#1a1a24]/80 dark:hover:bg-white/[0.08]"
          >
            View pricing
          </Button>
        </div>
      </div>
    </section>
  )
}
