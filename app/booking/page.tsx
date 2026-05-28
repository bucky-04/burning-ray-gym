import type { Metadata } from "next";
import { BookingPanel } from "@/components/sections/booking-panel";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Booking",
  description: "Book a free consultation, membership inquiry or personal training inquiry at Burning Ray-Gym & Wellness."
};

export default function BookingPage() {
  return (
    <main className="pt-28">
      <section className="section-y">
        <div className="container-padded">
          <SectionHeading
            eyebrow="Booking"
            title="Reserve your first conversation"
            text="Send a free consultation request, ask about memberships or start a personal training inquiry. Submissions are ready to store in Supabase."
          />
          <div className="mt-12">
            <BookingPanel />
          </div>
        </div>
      </section>
    </main>
  );
}
