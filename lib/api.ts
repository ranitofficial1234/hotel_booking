
import axios from "axios";
import { Listing, Booking, SearchParams } from "@/types";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});


export async function getListings(params?: SearchParams): Promise<Listing[]> {
  const { data } = await api.get("/api/listings", { params });
  return data;
}

export async function getListingById(id: string): Promise<Listing> {
  const { data } = await api.get(`/api/listings/${id}`);
  return data;
}


export async function createBooking(bookingData: {
  listingId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}): Promise<Booking> {
  const { data } = await api.post("/api/bookings", bookingData);
  return data;
}

export async function getBookings(): Promise<Booking[]> {
  const { data } = await api.get("/api/bookings");
  return data;
}

export default api;
