import Image from "next/image";
import type { Metadata } from "next";
import { CTASection } from "@/components/sections/cta";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "The story, coaching philosophy and community behind Burning Ray-Gym & Wellness in Berhampore."
};

export default function AboutPage() {
  return (
    <main className="pt-28">
      <section className="section-y">
        <div className="container-padded grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="About Burning Ray"
              title="A gym built for transformation, community and discipline"
              text="Fitness is not only about a heavier lift or a smaller number on the scale. It is about keeping a promise to yourself, showing up with intention and becoming stronger in the places life can see."
            />
            <div className="mt-8 space-y-5 text-lg leading-9 text-zinc-300">
              <p>
                Burning Ray-Gym & Wellness brings a premium, focused fitness environment to Berhampore. The studio is shaped for people who want professional coaching, serious equipment and a community that respects effort.
              </p>
              <p>
                Whether your goal is fat loss, muscle gain, strength, confidence or a healthier routine, the coaching approach is simple: assess honestly, train safely, progress steadily and make discipline feel sustainable.
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10">
            <Image src="/images/studio-floor.png" alt="Burning Ray gym studio floor" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>
        </div>
      </section>
      <section className="bg-[#090909] py-16">
        <div className="container-padded grid gap-5 md:grid-cols-3">
          {["Professional coaching", "Motivated community", "Wellness lifestyle"].map((item) => (
            <div key={item} className="glass rounded-lg p-6">
              <h2 className="font-display text-3xl uppercase">{item}</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                Premium training culture with clear standards, practical guidance and a floor designed for focused progress.
              </p>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
    </main>
  );
}
