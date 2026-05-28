import type { Metadata } from "next";
import { PricingSection } from "@/components/sections/pricing";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Membership Plans",
  description: "Monthly, quarterly, half-yearly and annual gym membership plans at Burning Ray-Gym & Wellness."
};

export default function MembershipPage() {
  return (
    <main className="pt-28">
      <PricingSection />
      <CTASection />
    </main>
  );
}
