import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(7),
  email: z.string().email().optional().or(z.literal("")),
  fitnessGoal: z.string().optional(),
  preferredTiming: z.string().optional(),
  source: z.string().optional(),
  message: z.string().optional(),
  inquiryType: z.enum(["booking", "membership", "personal-training"]).optional()
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    console.info("Booking submission received without Supabase env:", parsed.data);
    return NextResponse.json({ ok: true, stored: false });
  }

  const { error } = await supabase.from("booking_requests").insert({
    name: parsed.data.name,
    phone: parsed.data.phone,
    email: parsed.data.email || null,
    fitness_goal: parsed.data.fitnessGoal || null,
    preferred_timing: parsed.data.preferredTiming || null,
    source: parsed.data.source || null,
    message: parsed.data.message || null,
    inquiry_type: parsed.data.inquiryType || "booking"
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, stored: true });
}
