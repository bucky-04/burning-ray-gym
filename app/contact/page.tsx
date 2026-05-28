import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp, visit or message Burning Ray-Gym & Wellness in Berhampore, West Bengal."
};

export default function ContactPage() {
  return (
    <main className="pt-28">
      <section className="section-y">
        <div className="container-padded">
          <SectionHeading
            eyebrow="Contact"
            title="Visit the floor or talk to the front desk"
            text="Call, WhatsApp or send a quick message. We are open Monday to Saturday in morning and evening training windows."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-5">
              <div className="glass rounded-lg p-6">
                <MapPin className="mb-4 h-6 w-6 text-orange-300" />
                <h2 className="font-display text-3xl uppercase">Address</h2>
                <p className="mt-3 leading-7 text-zinc-300">{business.address}</p>
              </div>
              <div className="glass rounded-lg p-6">
                <Clock className="mb-4 h-6 w-6 text-orange-300" />
                <h2 className="font-display text-3xl uppercase">Business Hours</h2>
                <div className="mt-3 space-y-3 text-zinc-300">
                  {business.hours.map((row) => (
                    <div key={row.day}>
                      <p className="font-semibold">{row.day}</p>
                      <p className="text-sm text-zinc-400">{row.times.join(" / ")}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild className="flex-1">
                  <a href={`tel:${business.phones[0].replace(/\s/g, "")}`}>
                    <Phone className="h-4 w-4" /> Click to Call
                  </a>
                </Button>
                <Button asChild variant="secondary" className="flex-1">
                  <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noreferrer">
                    <MessageCircle className="h-4 w-4" /> WhatsApp
                  </a>
                </Button>
              </div>
            </div>
            <LeadForm type="contact" title="Send a Message" />
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border border-white/10">
            <iframe
              title="Burning Ray-Gym & Wellness map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(business.mapsQuery)}&output=embed`}
              loading="lazy"
              className="h-[420px] w-full border-0 grayscale-[0.35] invert-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
