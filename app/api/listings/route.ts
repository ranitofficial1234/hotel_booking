
import { NextRequest, NextResponse } from "next/server";
import { listings } from "@/lib/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const location = searchParams.get("location")?.toLowerCase();
  const category = searchParams.get("category");
  const guests = searchParams.get("guests");

  let filtered = [...listings];

  if (location) {
    filtered = filtered.filter(
      (l) =>
        l.location.toLowerCase().includes(location) ||
        l.country.toLowerCase().includes(location) ||
        l.title.toLowerCase().includes(location)
    );
  }

  if (category && category !== "all") {
    filtered = filtered.filter((l) => l.category === category);
  }

  if (guests) {
    filtered = filtered.filter((l) => l.maxGuests >= parseInt(guests));
  }

  return NextResponse.json(filtered);
}
