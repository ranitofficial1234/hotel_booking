"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getListings } from "@/lib/api";
import { Listing } from "@/types";
import ListingCard from "@/components/ListingCard";
import CategoryBar from "@/components/CategoryBar";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const locationParam = searchParams.get("location") || "";
  const guestsParam = searchParams.get("guests") || "";

  const [location, setLocation] = useState(locationParam);
  const [guests, setGuests] = useState(guestsParam);
  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch whenever filters change
  useEffect(() => {
    async function fetchResults() {
      setLoading(true);
      try {
        const params: Record<string, string> = {};
        if (location) params.location = location;
        if (guests) params.guests = guests;
        if (selectedCategory !== "all") params.category = selectedCategory;

        const data = await getListings(params);
        setListings(data);
      } catch (err) {
        console.error("Search failed:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
  }, [location, guests, selectedCategory]);

  // Update the URL and re-search when user submits the search bar
  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (guests) params.set("guests", guests);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <div>
      {/* Search Bar Panel */}
      <div className="bg-white border-b border-gray-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSearch} className="flex flex-wrap gap-2 items-end">
            {/* Location */}
            <div className="flex-1 min-w-48">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Where</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Any destination"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-800"
              />
            </div>

            {/* Check-in */}
            <div className="min-w-36">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Check-in</label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-800"
              />
            </div>

            {/* Check-out */}
            <div className="min-w-36">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Check-out</label>
              <input
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-800"
              />
            </div>

            {/* Guests */}
            <div className="min-w-28">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Guests</label>
              <input
                type="number"
                value={guests}
                min={1}
                max={20}
                onChange={(e) => setGuests(e.target.value)}
                placeholder="Any"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-gray-800"
              />
            </div>

            {/* Search Button */}
            <button
              type="submit"
              className="bg-[#FF385C] text-white px-5 py-2 rounded-lg font-medium hover:bg-[#E31C5F] transition-colors flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Search
            </button>
          </form>
        </div>
      </div>

      <CategoryBar selected={selectedCategory} onChange={setSelectedCategory} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!loading && (
          <p className="text-sm text-gray-500 mb-6">
            {listings.length === 0
              ? "No results found"
              : `${listings.length} place${listings.length !== 1 ? "s" : ""} found${location ? ` in "${location}"` : ""}`}
          </p>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-xl mb-2" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-1" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-5xl mb-4">🔍</p>
            <h2 className="text-xl font-semibold mb-2">No exact matches</h2>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => { setLocation(""); setGuests(""); setSelectedCategory("all"); }}
              className="border border-gray-800 px-5 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
