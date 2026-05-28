"use client";

import Image from "next/image";
import { Camera, ExternalLink, Play, X } from "lucide-react";
import { useState } from "react";
import { galleryItems } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

type Item = (typeof galleryItems)[number];

export function GalleryGrid({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState<Item | null>(null);

  return (
    <section className={compact ? "" : "section-y"}>
      <div className="container-padded">
        <SectionHeading
          eyebrow="Gallery / Media"
          title="Real gym energy, ready for Instagram media"
          text="A responsive masonry-style grid with lightbox support. Add public Instagram post URLs in Sanity for lightweight embeds without Graph API complexity."
        />
        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {galleryItems.map((item, index) => (
            <button
              key={item.title}
              onClick={() => setActive(item)}
              className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-lg border border-white/10 bg-white/5 text-left transition hover:-translate-y-1 hover:border-orange-300/35"
            >
              {item.type === "instagram" ? (
                <div className="flex aspect-[4/5] flex-col items-center justify-center gap-5 bg-gradient-to-br from-zinc-950 via-zinc-900 to-red-950 p-8 text-center">
                  <Camera className="h-14 w-14 text-orange-200" />
                  <p className="font-display text-3xl uppercase">Embed @{`burnin_ray`}</p>
                  <p className="text-sm leading-6 text-zinc-300">
                    Paste a public Instagram URL in Sanity to render a reel, photo or clip.
                  </p>
                </div>
              ) : (
                <div className={`relative ${index === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <Image
                    src={item.src || "/images/studio-floor.png"}
                    alt={item.title}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <Play className="absolute right-4 top-4 h-9 w-9 rounded-md bg-black/55 p-2 text-orange-200 backdrop-blur" />
                </div>
              )}
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.28em] text-orange-200">{item.category}</p>
                <h3 className="mt-2 font-display text-2xl uppercase">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/86 p-4 backdrop-blur">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-lg border border-white/10 bg-zinc-950">
            <button
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-md bg-black/65"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
            {active.type === "instagram" ? (
              <div className="grid min-h-[440px] place-items-center p-8 text-center">
                <div>
                  <Camera className="mx-auto h-14 w-14 text-orange-200" />
                  <h3 className="mt-5 font-display text-4xl uppercase">Instagram media slot</h3>
                  <p className="mx-auto mt-4 max-w-lg text-zinc-300">
                    Use a public Instagram post URL in the Gallery Media schema. The page is prepared for
                    blockquote embeds or manually synced CMS media.
                  </p>
                  <Button asChild className="mt-6" variant="secondary">
                    <a href={active.instagramUrl} target="_blank" rel="noreferrer">
                      Open Instagram <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
            ) : (
              <div className="relative aspect-video">
                <Image src={active.src || "/images/studio-floor.png"} alt={active.title} fill className="object-cover" sizes="90vw" />
              </div>
            )}
            <div className="p-6">
              <p className="text-xs uppercase tracking-[0.28em] text-orange-200">{active.category}</p>
              <h3 className="mt-2 font-display text-3xl uppercase">{active.title}</h3>
              <p className="mt-2 text-zinc-300">{active.caption}</p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
