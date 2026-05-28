"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

type LeadFormProps = {
  type: "contact" | "booking" | "membership" | "personal-training";
  title?: string;
};

export function LeadForm({ type, title }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    const endpoint = type === "contact" ? "/api/contact" : "/api/booking";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, inquiryType: type })
    });

    if (response.ok) {
      form.reset();
      setStatus("success");
    } else {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="glass rounded-lg p-6 md:p-8">
      {title ? <h3 className="mb-6 font-display text-3xl uppercase">{title}</h3> : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="name" placeholder="Name" required />
        <Input name="phone" placeholder="Phone" required />
        <Input name="email" placeholder="Email" type="email" />
        <Select name="fitnessGoal" defaultValue="">
          <option value="" disabled>
            Fitness Goal
          </option>
          <option>Weight loss</option>
          <option>Muscle gain</option>
          <option>Strength training</option>
          <option>Personal training</option>
          <option>General wellness</option>
        </Select>
        <Select name="preferredTiming" defaultValue="">
          <option value="" disabled>
            Preferred Timing
          </option>
          <option>6:00 AM - 8:00 AM</option>
          <option>8:00 AM - 11:00 AM</option>
          <option>4:00 PM - 7:00 PM</option>
          <option>7:00 PM - 10:30 PM</option>
        </Select>
        <Input name="source" placeholder="How did you hear about us?" />
      </div>
      <Textarea name="message" placeholder="Message" className="mt-4" />
      <Button className="mt-5 w-full sm:w-auto" disabled={status === "loading"}>
        <Send className="h-4 w-4" />
        {status === "loading" ? "Sending..." : "Submit Inquiry"}
      </Button>
      {status === "success" ? (
        <p className="mt-4 text-sm text-green-300">Thanks. Your inquiry has been recorded.</p>
      ) : null}
      {status === "error" ? (
        <p className="mt-4 text-sm text-red-300">Something went wrong. Please call or WhatsApp the gym.</p>
      ) : null}
    </form>
  );
}
