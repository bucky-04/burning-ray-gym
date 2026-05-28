import Link from "next/link";
import { Check, Flame } from "lucide-react";
import { plans } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/section-heading";

export function PricingSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "" : "section-y"}>
      <div className="container-padded">
        <SectionHeading
          eyebrow="Membership"
          title="Premium plans, simple commitments"
          text="Registration fee: ₹500 - ₹1000. Monthly access starts around ₹1000. Discounted long-term packages are available at the front desk."
          align={compact ? "left" : "center"}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="glass flex min-h-[420px] flex-col rounded-lg p-6 transition hover:-translate-y-1 hover:border-orange-300/35"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <p className="rounded-md bg-white/8 px-3 py-1 text-xs uppercase tracking-[0.2em] text-orange-200">
                  {plan.highlight}
                </p>
                <Flame className="h-5 w-5 text-orange-300" />
              </div>
              <h3 className="font-display text-3xl uppercase">{plan.name}</h3>
              <div className="mt-5">
                <p className="font-display text-5xl uppercase text-gradient">{plan.price}</p>
                <p className="mt-1 text-sm text-zinc-400">{plan.period}</p>
              </div>
              <ul className="mt-7 flex-1 space-y-4 text-sm text-zinc-300">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button asChild className="mt-8 w-full">
                <Link href="/booking">Enquire Now</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
