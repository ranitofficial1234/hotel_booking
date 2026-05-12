"use client";

import { useState, useEffect } from "react";
import { Listing } from "@/types";
import { getListings } from "@/lib/api";
import ListingCard from "@/components/ListingCard";
import CategoryBar from "@/components/CategoryBar";

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

 useEffect(() => {
    fetchListings();
  }, [selectedCategory]);

  async function fetchListings() {
    try {
      setLoading(true);
      setError("");
      const params = selectedCategory !== "all" ? { category: selectedCategory } : {};
      const data = await getListings(params);
      setListings(data);
    } catch (err) {
      setError("Failed to load listings. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <CategoryBar selected={selectedCategory} onChange={setSelectedCategory} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedCategory === "all" && (
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Find your next adventure
            </h1>
            <p className="text-gray-500 text-lg">
              Discover unique stays around the world
            </p>
          </div>
        )}

        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-xl mb-3" />
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/4" />
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center py-12">
            <p className="text-red-500 mb-4">{error}</p>
            <button onClick={fetchListings} className="btn-airbnb">
              Try Again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && listings.length === 0 && (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🏠</div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">No listings found</h2>
            <p className="text-gray-500">Try a different category</p>
          </div>
        )}

        {/* Listings grid */}
        {!loading && !error && listings.length > 0 && (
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
