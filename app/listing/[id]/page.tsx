"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { getListingById, createBooking } from "@/lib/api";
import { Listing } from "@/types";

export default function ListingPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Booking form state
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState("");

  // Fetch listing data on mount
  useEffect(() => {
    async function fetchListing() {
      try {
        const data = await getListingById(id);
        setListing(data);
      } catch {
        setError("Listing not found");
      } finally {
        setLoading(false);
      }
    }
    fetchListing();
  }, [id]);

  // Calculate number of nights for price preview
  function getNights(): number {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  const nights = getNights();
  const totalPrice = listing ? listing.price * nights : 0;

  // Handle booking submission
  async function handleBooking(e: React.FormEvent) {
    e.preventDefault();
    setBookingError("");

    if (!checkIn || !checkOut) {
      setBookingError("Please select check-in and check-out dates.");
      return;
    }
    if (nights <= 0) {
      setBookingError("Check-out must be after check-in.");
      return;
    }

    setBookingLoading(true);
    try {
      await createBooking({ listingId: id, checkIn, checkOut, guests });
      setBookingSuccess(true);
    } catch {
      setBookingError("Booking failed. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-2/3 mb-4" />
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-96 mb-8">
          <div className="col-span-2 row-span-2 bg-gray-200 rounded-l-xl" />
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-200 rounded-r-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center">
        <p className="text-2xl mb-2">😕</p>
        <p className="text-gray-600 font-medium">{error || "Listing not found"}</p>
        <button onClick={() => router.back()} className="mt-4 text-[#FF385C] underline text-sm">
          Go back
        </button>
      </div>
    );
  }

  if (bookingSuccess) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-2xl font-semibold mb-2">Booking Confirmed!</h2>
        <p className="text-gray-600 mb-1">
          <strong>{listing.title}</strong>
        </p>
        <p className="text-gray-500 text-sm mb-6">
          {checkIn} → {checkOut} · {nights} nights · {guests} guest{guests > 1 ? "s" : ""}
        </p>
        <p className="text-xl font-semibold mb-8">Total: ${totalPrice.toLocaleString()}</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => router.push("/bookings")} className="btn-airbnb">
            View My Trips
          </button>
          <button onClick={() => router.push("/")} className="border border-gray-300 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
            Explore More
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1 text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors mb-4"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      {/* Title */}
      <h1 className="text-2xl font-semibold mb-2">{listing.title}</h1>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm mb-4">
        <span className="flex items-center gap-1 font-medium">
          ⭐ {listing.rating} · <span className="text-gray-500 font-normal underline cursor-pointer">{listing.reviewCount} reviews</span>
        </span>
        {listing.isSuperhost && <span>· 🏅 Superhost</span>}
        <span className="text-gray-500">· {listing.location}, {listing.country}</span>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-72 sm:h-96 rounded-xl overflow-hidden mb-8">
        <div className="col-span-2 row-span-2 relative">
          <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
        </div>
        {listing.images.slice(1, 5).map((img, i) => (
          <div key={i} className="relative">
            <Image src={img} alt={`${listing.title} ${i + 2}`} fill className="object-cover" />
          </div>
        ))}
      </div>

      {/* Main Content + Booking Widget */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left: Details */}
        <div className="flex-1 min-w-0">
          {/* Host Info */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-semibold">
                Hosted by {listing.host.name}
              </h2>
              <p className="text-gray-500 text-sm mt-0.5">
                {listing.maxGuests} guests · {listing.bedrooms} bedrooms · {listing.bathrooms} bathrooms
              </p>
            </div>
            <Image
              src={listing.host.avatar}
              alt={listing.host.name}
              width={48}
              height={48}
              className="rounded-full object-cover w-12 h-12 flex-shrink-0"
            />
          </div>

          {/* Superhost badge */}
          {listing.isSuperhost && (
            <div className="flex items-start gap-4 py-6 border-b border-gray-200">
              <span className="text-2xl">🏅</span>
              <div>
                <p className="font-medium">{listing.host.name} is a Superhost</p>
                <p className="text-gray-500 text-sm mt-0.5">
                  Superhosts are experienced, highly rated hosts who are committed to providing great stays.
                </p>
              </div>
            </div>
          )}

          {/* Description */}
          <div className="py-6 border-b border-gray-200">
            <p className="text-gray-700 leading-relaxed">{listing.description}</p>
          </div>

          {/* Amenities */}
          <div className="py-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
            <div className="grid grid-cols-2 gap-3">
              {listing.amenities.map((amenity) => (
                <div key={amenity} className="flex items-center gap-3 text-sm text-gray-700">
                  <span className="text-lg">✓</span>
                  {amenity}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Booking Widget */}
        <div className="lg:w-80 xl:w-96">
          <div className="border border-gray-200 rounded-2xl shadow-lg p-6 sticky top-24">
            <div className="flex items-baseline gap-1 mb-5">
              <span className="text-2xl font-semibold">${listing.price}</span>
              <span className="text-gray-600">/ night</span>
            </div>

            <form onSubmit={handleBooking} className="space-y-3">
              {/* Date inputs */}
              <div className="border border-gray-300 rounded-xl overflow-hidden">
                <div className="grid grid-cols-2 divide-x divide-gray-300">
                  <div className="p-3">
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                      Check-in
                    </label>
                    <input
                      type="date"
                      value={checkIn}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full text-sm outline-none bg-transparent"
                    />
                  </div>
                  <div className="p-3">
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                      Check-out
                    </label>
                    <input
                      type="date"
                      value={checkOut}
                      min={checkIn || new Date().toISOString().split("T")[0]}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full text-sm outline-none bg-transparent"
                    />
                  </div>
                </div>
                {/* Guests */}
                <div className="p-3 border-t border-gray-300">
                  <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">
                    Guests
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full text-sm outline-none bg-transparent"
                  >
                    {Array.from({ length: listing.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n} guest{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Error message */}
              {bookingError && (
                <p className="text-red-500 text-sm">{bookingError}</p>
              )}

              {/* Reserve button */}
              <button
                type="submit"
                disabled={bookingLoading}
                className="btn-airbnb w-full text-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {bookingLoading ? "Reserving..." : "Reserve"}
              </button>

              <p className="text-center text-gray-500 text-xs">You won't be charged yet</p>

              {/* Price breakdown */}
              {nights > 0 && (
                <div className="space-y-2 pt-3 border-t border-gray-200 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 underline cursor-pointer">
                      ${listing.price} × {nights} night{nights > 1 ? "s" : ""}
                    </span>
                    <span>${(listing.price * nights).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 underline cursor-pointer">Service fee</span>
                    <span>${Math.round(listing.price * nights * 0.12).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between font-semibold pt-2 border-t border-gray-200">
                    <span>Total</span>
                    <span>${Math.round(listing.price * nights * 1.12).toLocaleString()}</span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
