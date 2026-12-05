import Image from "next/image"
import Link from "next/link"

import ctaBg from "@/images/cta-bg.png"
import { Button } from "@/components/ui/button"

export function Cta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-[#08080c] px-6 py-16 text-white sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#090816] px-6 py-16 text-center shadow-[0_24px_100px_rgba(0,0,0,0.45)] sm:px-10 sm:py-20 lg:py-24">
          <Image
            src={ctaBg}
            alt=""
            fill
            priority={false}
            className="pointer-events-none absolute inset-0 object-cover object-center"
            sizes="(min-width: 1120px) 1120px, 100vw"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(99,84,255,0.18),transparent_55%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08080c]/40 to-transparent"
          />

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <h2
              id="cta-heading"
              className="text-3xl font-semibold tracking-[-0.04em] text-balance text-white sm:text-4xl lg:text-[3.25rem] lg:leading-[1.1]"
            >
              Your next role is already looking for you
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-pretty text-white/55 sm:text-[15px]">
              Build a profile in three minutes. The matches start arriving
              tomorrow morning.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Button
                render={<Link href="/sign-up" />}
                size="lg"
                className="h-11 rounded-xl bg-white px-6 text-sm font-medium text-[#0b0b10] hover:bg-white/90 focus-visible:border-white/50 focus-visible:ring-white/20"
              >
                Create a free account
              </Button>
              <Button
                render={<Link href="/pricing" />}
                variant="outline"
                size="lg"
                className="h-11 rounded-xl border-white/12 bg-[#1a1a24]/80 px-6 text-sm font-medium text-white/85 hover:bg-white/[0.08] hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 dark:border-white/12 dark:bg-[#1a1a24]/80 dark:hover:bg-white/[0.08]"
              >
                View pricing
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
