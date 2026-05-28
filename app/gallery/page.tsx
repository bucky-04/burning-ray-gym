import type { Metadata } from "next";
import { GalleryGrid } from "@/components/sections/gallery-grid";

export const metadata: Metadata = {
  title: "Gallery / Media",
  description: "Gym photos, reels, workout clips and transformation media from Burning Ray-Gym & Wellness."
};

export default function GalleryPage() {
  return (
    <main className="pt-28">
      <GalleryGrid />
    </main>
  );
}
