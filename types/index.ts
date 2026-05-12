
export interface Listing {
  id: string;
  title: string;
  description: string;
  location: string;
  country: string;
  price: number; // per night in USD
  rating: number;
  reviewCount: number;
  images: string[];
  host: Host;
  amenities: string[];
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  category: string;
  isSuperhost: boolean;
}

export interface Host {
  id: string;
  name: string;
  avatar: string;
  isSuperhost: boolean;
  joinedYear: number;
}

export interface Booking {
  id: string;
  listingId: string;
  listingTitle: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  nights: number;
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;
}

export interface SearchParams {
  location?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  category?: string;
}
