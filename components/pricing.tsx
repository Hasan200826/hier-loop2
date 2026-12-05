"use client"

import * as React from "react"
import { ArrowRight, Check, Sparkles } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

type Billing = "monthly" | "yearly"

const plans = [
  {
    name: "Starter",
    description: "Start building your hire list.",
    monthly: 0,
    yearly: 0,
    featured: false,
    cta: "Choose this plan",
    features: [
      "Up to 5 active job listings",
      "Basic resume search tools",
      "Email job alerts",
      "1-click apply",
      "Saved candidate list",
    ],
  },
  {
    name: "Growth",
    description: "Scale hiring with smarter tools.",
    monthly: 17,
    yearly: 14,
    featured: true,
    cta: "Choose this plan",
    features: [
      "Up to 20 active job postings",
      "Advanced resume filters",
      "Company growth dashboard",
      "AI cover letter drafts",
      "Priority support",
    ],
  },
  {
    name: "Premium",
    description: "Unlock the full hiring suite.",
    monthly: 99,
    yearly: 79,
    featured: false,
    cta: "Choose this plan",
    features: [
      "Everything in Growth",
      "Unlimited active job postings",
      "Multi-company candidate profiles",
      "Bulk hiring analytics",
      "Dedicated recruiter network",
    ],
  },
] as const

export function Pricing() {
  const [billing, setBilling] = React.useState<Billing>("monthly")

  return (
    <section
      aria-labelledby="pricing-heading"
      className="relative isolate overflow-hidden bg-[#08080c] px-6 py-20 text-white sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(108,92,231,0.12),transparent_65%)]"
      />

      <div className="mx-auto w-full max-w-[1120px]">
        <div className="flex flex-col items-center text-center">
          <p className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] text-white/55 uppercase">
            <span aria-hidden className="size-1 rounded-full bg-[#6c8cff]" />
            <Sparkles
              aria-hidden
              className="size-3 text-[#6c8cff]"
              strokeWidth={1.8}
            />
            Pricing
            <Sparkles
              aria-hidden
              className="size-3 text-[#6c8cff]"
              strokeWidth={1.8}
            />
            <span aria-hidden className="size-1 rounded-full bg-[#6c8cff]" />
          </p>

          <h2
            id="pricing-heading"
            className="mt-5 max-w-[16ch] text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
          >
            Pay for the leverage, not the listings
          </h2>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
            <button
              type="button"
              aria-pressed={billing === "yearly"}
              onClick={() => setBilling("yearly")}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none",
                billing === "yearly"
                  ? "bg-white/10 text-white"
                  : "text-white/45 hover:text-white/75"
              )}
            >
              Yearly
            </button>
            <button
              type="button"
              aria-pressed={billing === "monthly"}
              onClick={() => setBilling("monthly")}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#8b5cf6]/50 focus-visible:outline-none",
                billing === "monthly"
                  ? "bg-white/10 text-white"
                  : "text-white/45 hover:text-white/75"
              )}
            >
              Monthly
              <span className="rounded-full bg-[#e879f9]/20 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-[#f0abfc] uppercase">
                Best
              </span>
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {plans.map((plan) => {
            const price = billing === "monthly" ? plan.monthly : plan.yearly

            return (
              <article
                key={plan.name}
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-6 sm:p-7",
                  plan.featured
                    ? "border-[#6c5ce7]/40 bg-[linear-gradient(180deg,rgba(108,92,231,0.14),rgba(13,13,18,0.96)_28%)] shadow-[0_0_0_1px_rgba(108,92,231,0.12),0_24px_80px_rgba(0,0,0,0.35)]"
                    : "border-white/[0.08] bg-[#0f0f14]/90"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-base font-semibold tracking-tight text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-xs text-white/40">
                      {plan.description}
                    </p>
                  </div>
                  {plan.featured ? (
                    <span className="rounded-full border border-[#6c5ce7]/35 bg-[#6c5ce7]/15 px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#c4b5fd]">
                      Popular
                    </span>
                  ) : null}
                </div>

                <div className="mt-6 flex items-end gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-white">
                    ${price}
                  </span>
                  <span className="mb-1 text-sm text-white/35">/mo</span>
                </div>
                <p className="mt-2 text-[11px] text-white/30">
                  {billing === "yearly"
                    ? "Billed yearly, cancel anytime."
                    : "Billed monthly, cancel anytime."}
                </p>

                <div aria-hidden className="my-6 h-px w-full bg-white/[0.07]" />

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-[13px] text-white/68"
                    >
                      <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-white/[0.06] text-white/70">
                        <Check
                          aria-hidden
                          className="size-2.5"
                          strokeWidth={2.2}
                        />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <Button
                    type="button"
                    variant={plan.featured ? "default" : "outline"}
                    className={cn(
                      "h-11 w-full rounded-xl text-sm font-medium",
                      plan.featured
                        ? "bg-[#6c5ce7] text-white shadow-[0_0_28px_rgba(108,92,231,0.28)] hover:bg-[#5b4ce0] focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30"
                        : "border-white/12 bg-white/[0.03] text-white hover:bg-white/[0.07] hover:text-white focus-visible:border-[#8b5cf6]/50 focus-visible:ring-[#8b5cf6]/30 dark:border-white/12 dark:bg-white/[0.03] dark:hover:bg-white/[0.07]"
                    )}
                    onClick={() =>
                      console.log("Selected plan:", {
                        plan: plan.name,
                        billing,
                        price,
                      })
                    }
                  >
                    {plan.cta}
                    <ArrowRight
                      aria-hidden
                      className="size-4"
                      strokeWidth={1.8}
                    />
                  </Button>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
