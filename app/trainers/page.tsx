import type { Metadata } from "next";
import { TrainersSection } from "@/components/sections/trainers";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Trainers",
  description: "Meet the personal trainers and coaches at Burning Ray-Gym & Wellness in Berhampore."
};

export default function TrainersPage() {
  return (
    <main className="pt-28">
      <TrainersSection />
      <CTASection />
    </main>
  );
}
