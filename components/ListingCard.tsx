"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Listing } from "@/types";

interface Props {
  listing: Listing;
}

export default function ListingCard({ listing }: Props) {
  const [currentImage, setCurrentImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  function prevImage(e: React.MouseEvent) {
    e.preventDefault();
    setCurrentImage((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1));
  }

  function nextImage(e: React.MouseEvent) {
    e.preventDefault();
    setCurrentImage((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1));
  }

  return (
    <Link href={`/listing/${listing.id}`} className="listing-card group block">
      {/* Image Container */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-200">
        <Image
          src={listing.images[currentImage]}
          alt={listing.title}
          fill
          className="card-image object-cover transition-transform duration-300"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-3 right-3 z-10"
        >
          <svg
            className={`w-6 h-6 transition-colors ${
              isWishlisted ? "fill-[#FF385C] stroke-[#FF385C]" : "fill-black/30 stroke-white"
            }`}
            viewBox="0 0 24 24"
            strokeWidth={2}
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </button>

        {/* Superhost Badge */}
        {listing.isSuperhost && (
          <div className="absolute top-3 left-3 bg-white text-xs font-semibold px-2 py-1 rounded-full shadow">
            ⭐ Superhost
          </div>
        )}

        {/* Image Navigation Arrows */}
        {listing.images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-1 shadow opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 rounded-full p-1 shadow opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Image Dots */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {listing.images.map((_, i) => (
            <div
              key={i}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                i === currentImage ? "bg-white" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Card Info */}
      <div className="mt-2 space-y-0.5">
        <div className="flex items-start justify-between">
          <h3 className="font-medium text-sm text-gray-900 truncate flex-1 mr-2">
            {listing.location}
          </h3>
          <span className="flex items-center gap-1 text-sm font-medium flex-shrink-0">
            <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            {listing.rating}
          </span>
        </div>
        <p className="text-gray-500 text-sm">{listing.title}</p>
        <p className="text-gray-500 text-sm">{listing.reviewCount} reviews</p>
        <p className="text-sm mt-1">
          <span className="font-semibold">${listing.price}</span>
          <span className="text-gray-600"> night</span>
        </p>
      </div>
    </Link>
  );
}
