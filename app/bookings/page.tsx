"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { getBookings } from "@/lib/api";
import { Booking } from "@/types";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBookings() {
      try {
        const data = await getBookings();
        setBookings(data);
      } catch (err) {
        console.error("Failed to load bookings:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchBookings();
  }, []);

  // Color badge per booking status
  const statusColors: Record<string, string> = {
    confirmed: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    cancelled: "bg-red-100 text-red-600",
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-semibold mb-2">Trips</h1>
      <p className="text-gray-500 mb-8">Your upcoming and past reservations</p>

      {loading ? (
        // Loading skeletons
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse border border-gray-200 rounded-2xl p-5 flex gap-4">
              <div className="w-24 h-24 bg-gray-200 rounded-xl flex-shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-5 bg-gray-200 rounded w-2/3" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-4 bg-gray-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : bookings.length === 0 ? (
        // Empty state
        <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-2xl">
          <p className="text-5xl mb-4">✈️</p>
          <h2 className="text-xl font-semibold mb-2">No trips yet</h2>
          <p className="text-gray-500 mb-6">Time to dust off your bags and plan a trip!</p>
          <Link href="/search" className="btn-airbnb inline-block">
            Start exploring
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => (
            <div
              key={booking.id}
              className="border border-gray-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 hover:shadow-md transition-shadow"
            >
              <div className="w-24 h-24 bg-gradient-to-br from-[#FF385C]/20 to-[#FF385C]/5 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🏠</span>
              </div>

              {/* Booking Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className="font-semibold text-lg truncate">{booking.listingTitle}</h3>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${statusColors[booking.status]}`}>
                    {booking.status}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mt-1">
                  {new Date(booking.checkIn).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  {" → "}
                  {new Date(booking.checkOut).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>

                <p className="text-gray-500 text-sm">
                  {booking.nights} night{booking.nights !== 1 ? "s" : ""} · {booking.guests} guest{booking.guests !== 1 ? "s" : ""}
                </p>

                <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
                  <p className="font-semibold">
                    Total: ${booking.totalPrice.toLocaleString()}
                  </p>
                  <Link
                    href={`/listing/${booking.listingId}`}
                    className="text-sm font-medium text-gray-700 underline hover:text-gray-900"
                  >
                    View listing →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
