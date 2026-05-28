import Image from "next/image";
import { Award, Dumbbell, Timer } from "lucide-react";
import { trainers } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function TrainersSection({ compact = false }: { compact?: boolean }) {
  return (
    <section className={compact ? "" : "section-y bg-[#090909]"}>
      <div className="container-padded">
        <SectionHeading
          eyebrow="Coaching team"
          title="Guidance that keeps the standard high"
          text="Modern trainer cards are CMS-ready, so names, images, certifications and specializations can be updated from Sanity later."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {trainers.map((trainer) => (
            <article key={trainer.name} className="glass group overflow-hidden rounded-lg">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={trainer.image}
                  alt={`${trainer.name}, ${trainer.expertise}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              </div>
              <div className="space-y-4 p-6">
                <div>
                  <h3 className="font-display text-3xl uppercase">{trainer.name}</h3>
                  <p className="text-orange-200">{trainer.expertise}</p>
                </div>
                <p className="flex gap-3 text-sm text-zinc-300">
                  <Award className="h-4 w-4 shrink-0 text-orange-300" /> {trainer.certifications}
                </p>
                <p className="flex gap-3 text-sm text-zinc-300">
                  <Timer className="h-4 w-4 shrink-0 text-orange-300" /> {trainer.experience}
                </p>
                <p className="flex gap-3 text-sm text-zinc-300">
                  <Dumbbell className="h-4 w-4 shrink-0 text-orange-300" /> {trainer.specialization}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
