import { NextResponse } from "next/server";
import { reviews } from "@/lib/site-data";

export const runtime = "nodejs";
export const revalidate = 86400;

export async function GET() {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!key || !placeId) {
    return NextResponse.json({
      source: "fallback",
      rating: 4.8,
      reviews
    });
  }

  const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
  url.searchParams.set("place_id", placeId);
  url.searchParams.set("fields", "rating,user_ratings_total,reviews");
  url.searchParams.set("key", key);

  const response = await fetch(url, { next: { revalidate: 86400 } });
  if (!response.ok) {
    return NextResponse.json({ source: "fallback", rating: 4.8, reviews });
  }

  const data = await response.json();
  return NextResponse.json({
    source: "google",
    rating: data.result?.rating ?? 4.8,
    total: data.result?.user_ratings_total ?? null,
    reviews: data.result?.reviews ?? reviews
  });
}
