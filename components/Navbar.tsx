"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Handle search form submission
  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (location.trim()) {
      router.push(`/search?location=${encodeURIComponent(location)}`);
    }
  }

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 flex-shrink-0">
            <svg className="w-8 h-8 text-[#FF385C]" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 1C11.5 1 7.5 4.5 7.5 9c0 6 8.5 16 8.5 22 0-6 8.5-16 8.5-22 0-4.5-4-8-8.5-8zm0 11a3 3 0 110-6 3 3 0 010 6z" />
            </svg>
            <span className="text-[#FF385C] font-bold text-xl hidden sm:block">airbnb</span>
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-xl hidden md:flex items-center border border-gray-300 rounded-full shadow-sm hover:shadow-md transition-shadow"
          >
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Where are you going?"
              className="flex-1 px-5 py-2 text-sm rounded-full outline-none bg-transparent"
            />
            <button
              type="submit"
              className="bg-[#FF385C] text-white rounded-full p-2 m-1 hover:bg-[#E31C5F] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </form>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <Link
              href="/search"
              className="hidden lg:block text-sm font-medium text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors"
            >
              Explore
            </Link>
            <Link
              href="/bookings"
              className="hidden lg:block text-sm font-medium text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full transition-colors"
            >
              My Trips
            </Link>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 border border-gray-300 rounded-full p-2 hover:shadow-md transition-shadow"
              >
                {/* Hamburger */}
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                {/* Avatar */}
                <div className="w-7 h-7 bg-gray-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                  </svg>
                </div>
              </button>

              {/* Dropdown */}
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-200 rounded-xl shadow-lg py-1 z-50">
                  <Link href="/search" className="block px-4 py-2 text-sm hover:bg-gray-50 font-medium" onClick={() => setShowUserMenu(false)}>
                    Explore
                  </Link>
                  <Link href="/bookings" className="block px-4 py-2 text-sm hover:bg-gray-50" onClick={() => setShowUserMenu(false)}>
                    My Trips
                  </Link>
                  <hr className="my-1 border-gray-200" />
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Sign up</button>
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Log in</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
