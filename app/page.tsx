import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/sections/hero";
import { FeaturesSection } from "@/components/sections/features";
import { PricingSection } from "@/components/sections/pricing";
import { TrainersSection } from "@/components/sections/trainers";
import { GalleryGrid } from "@/components/sections/gallery-grid";
import { ReviewsSection } from "@/components/sections/reviews";
import { CTASection } from "@/components/sections/cta";
import { transformationSteps } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturesSection />
      <section className="section-y">
        <div className="container-padded grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10">
            <Image src="/images/transformation.png" alt="Lifestyle transformation training environment" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.34em] text-orange-300">Transformation method</p>
            <h2 className="section-title">Discipline becomes visible</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              Burning Ray combines structured training, practical wellness habits and community momentum so members can turn effort into a lifestyle.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {transformationSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="rounded-lg border border-white/10 bg-white/5 p-5">
                    <Icon className="mb-4 h-6 w-6 text-orange-300" />
                    <h3 className="font-display text-2xl uppercase">{step.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-zinc-400">{step.text}</p>
                  </div>
                );
              })}
            </div>
            <Button asChild className="mt-8" variant="secondary">
              <Link href="/about">
                Read Our Story <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <PricingSection />
      <TrainersSection />
      <GalleryGrid />
      <ReviewsSection />
      <CTASection />
    </main>
  );
}
