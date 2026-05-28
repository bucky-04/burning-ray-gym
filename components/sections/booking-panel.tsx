"use client";

import { CalendarDays, Clock } from "lucide-react";
import { useState } from "react";
import { LeadForm } from "@/components/forms/lead-form";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "booking", label: "Free Consultation", type: "booking" as const },
  { id: "membership", label: "Membership", type: "membership" as const },
  { id: "personal-training", label: "Personal Training", type: "personal-training" as const }
];

const slots = ["6:00 AM", "7:30 AM", "9:00 AM", "4:30 PM", "6:30 PM", "8:30 PM"];

export function BookingPanel() {
  const [active, setActive] = useState(tabs[0]);
  const [slot, setSlot] = useState(slots[0]);

  return (
    <div className="grid gap-6 lg:grid-cols-[0.78fr_1.22fr]">
      <div className="glass rounded-lg p-6">
        <div className="mb-6 flex items-center gap-3">
          <CalendarDays className="h-6 w-6 text-orange-300" />
          <h2 className="font-display text-3xl uppercase">Choose inquiry type</h2>
        </div>
        <div className="grid gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab)}
              className={cn(
                "rounded-md border border-white/10 px-4 py-3 text-left text-sm font-semibold text-zinc-300 transition",
                active.id === tab.id && "border-orange-300/50 bg-orange-500/12 text-white"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          <div className="mb-4 flex items-center gap-3">
            <Clock className="h-5 w-5 text-orange-300" />
            <p className="font-semibold">Preferred slot preview</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {slots.map((item) => (
              <button
                key={item}
                onClick={() => setSlot(item)}
                className={cn(
                  "h-12 rounded-md border border-white/10 bg-black/25 text-sm transition hover:border-orange-300/45",
                  slot === item && "border-orange-300/60 bg-orange-500/12 text-orange-100"
                )}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs leading-6 text-zinc-500">
            Calendar-style slots are informational for now. Future Fresha or Mindbody integration can replace this panel.
          </p>
        </div>
      </div>

      <LeadForm type={active.type} title={active.label} />
    </div>
  );
}
