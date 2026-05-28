"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { reviews } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export function ReviewsSection({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const review = reviews[index];

  return (
    <section className={compact ? "" : "section-y bg-[#090909]"}>
      <div className="container-padded">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <SectionHeading
            eyebrow="Google reviews"
            title="Trusted by the Berhampore fitness community"
            text="The API route supports Google Places API with caching, and falls back to CMS/manual reviews when credentials are not configured."
          />

          <div className="glass rounded-lg p-6 md:p-8">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-6xl uppercase text-gradient">4.8</p>
                <div className="mt-2 flex text-orange-300">
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star key={starIndex} className="h-5 w-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="max-w-xs text-right text-sm leading-6 text-zinc-400">
                Overall rating summary can be powered by Google Places or updated from Sanity.
              </p>
            </div>

            <div className="min-h-[190px] rounded-lg border border-white/10 bg-black/35 p-6">
              <div className="mb-4 flex text-orange-300">
                {Array.from({ length: review.rating }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="text-xl leading-9 text-zinc-100">“{review.text}”</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-orange-400 font-bold">
                  {review.name.slice(0, 1)}
                </div>
                <div>
                  <p className="font-semibold">{review.name}</p>
                  <p className="text-sm text-zinc-500">Google review</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <Button
                variant="secondary"
                size="icon"
                aria-label="Previous review"
                onClick={() => setIndex((value) => (value - 1 + reviews.length) % reviews.length)}
              >
                <ChevronLeft className="h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                aria-label="Next review"
                onClick={() => setIndex((value) => (value + 1) % reviews.length)}
              >
                <ChevronRight className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
