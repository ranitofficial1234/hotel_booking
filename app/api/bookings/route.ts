// API endpoints:

import { NextRequest, NextResponse } from "next/server";
import { listings } from "@/lib/data";
import { Booking } from "@/types";

let bookings: Booking[] = [];

export async function GET() {
  return NextResponse.json(bookings);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { listingId, checkIn, checkOut, guests } = body;

 if (!listingId || !checkIn || !checkOut || !guests) {
    return NextResponse.json(
      { error: "Missing required fields: listingId, checkIn, checkOut, guests" },
      { status: 400 }
    );
  }

  const listing = listings.find((l) => l.id === listingId);
  if (!listing) {
    return NextResponse.json({ error: "Listing not found" }, { status: 404 });
  }

  const checkInDate = new Date(checkIn);
  const checkOutDate = new Date(checkOut);
  const nights = Math.ceil(
    (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (nights <= 0) {
    return NextResponse.json(
      { error: "Check-out must be after check-in" },
      { status: 400 }
    );
  }

  const newBooking: Booking = {
    id: `booking-${Date.now()}`,
    listingId,
    listingTitle: listing.title,
    checkIn,
    checkOut,
    guests: Number(guests),
    nights,
    totalPrice: listing.price * nights,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  bookings.push(newBooking);

  return NextResponse.json(newBooking, { status: 201 });
}
