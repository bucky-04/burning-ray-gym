import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/site-data";

export function CTASection() {
  return (
    <section className="section-y">
      <div className="container-padded">
        <div className="glass overflow-hidden rounded-lg p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.34em] text-orange-300">
                Start this week
              </p>
              <h2 className="font-display text-5xl uppercase leading-none md:text-7xl">
                Book your free consultation and step onto the floor.
              </h2>
              <p className="mt-5 max-w-2xl text-zinc-300">
                Tell us your goal, preferred timing and current fitness level. The front desk or a trainer can help you choose the right plan.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Button asChild size="lg">
                <Link href="/booking">
                  Book Now <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <a href={`tel:${business.phones[0].replace(/\s/g, "")}`}>
                  <Phone className="h-5 w-5" /> Call Front Desk
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
