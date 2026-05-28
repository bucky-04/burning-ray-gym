import type { Metadata } from "next";
import { ReviewsSection } from "@/components/sections/reviews";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Reviews",
  description: "Google reviews and testimonials for Burning Ray-Gym & Wellness in Berhampore."
};

export default function ReviewsPage() {
  return (
    <main className="pt-28">
      <ReviewsSection />
      <CTASection />
    </main>
  );
}
