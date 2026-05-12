# 🏠 Airbnb Clone — Next.js + TypeScript + Tailwind CSS

A beginner-friendly full-stack Airbnb clone built with:
- **Next.js 14** (App Router) — React framework with built-in API routes
- **TypeScript** — Type-safe JavaScript
- **Tailwind CSS** — Utility-first styling
- **Axios** — HTTP client for calling APIs

---

## 📁 Project Structure (explained simply)

```
airbnb-clone/
│
├── app/                         ← All pages & API routes live here
│   ├── layout.tsx               ← Wraps every page (Navbar goes here)
│   ├── page.tsx                 ← Home page (/)
│   │
│   ├── search/
│   │   └── page.tsx             ← Search results page (/search)
│   │
│   ├── listing/
│   │   └── [id]/
│   │       └── page.tsx         ← Individual listing page (/listing/1)
│   │
│   ├── bookings/
│   │   └── page.tsx             ← My Trips page (/bookings)
│   │
│   └── api/                     ← Backend API routes (like Express routes)
│       ├── listings/
│       │   ├── route.ts         ← GET /api/listings
│       │   └── [id]/
│       │       └── route.ts     ← GET /api/listings/:id
│       └── bookings/
│           └── route.ts         ← GET + POST /api/bookings
│
├── components/                  ← Reusable UI pieces
│   ├── Navbar.tsx               ← Top navigation bar
│   ├── ListingCard.tsx          ← Property card with image carousel
│   ├── CategoryBar.tsx          ← Horizontal category filter
│   └── Footer.tsx               ← Page footer
│
├── lib/
│   ├── data.ts                  ← Mock listing data (your "database")
│   └── api.ts                   ← Axios functions to call the API
│
├── types/
│   └── index.ts                 ← TypeScript type definitions
│
└── package.json                 ← Dependencies
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

### 3. Open in browser
```
http://localhost:3000
```

---

## 🔌 API Endpoints

All API routes are in `app/api/`. Next.js turns these files into real HTTP endpoints automatically.

| Method | URL                     | What it does               |
|--------|-------------------------|----------------------------|
| GET    | `/api/listings`         | Get all listings           |
| GET    | `/api/listings?location=paris` | Filter by location  |
| GET    | `/api/listings?category=Beach` | Filter by category  |
| GET    | `/api/listings/1`       | Get single listing by ID   |
| GET    | `/api/bookings`         | Get all bookings           |
| POST   | `/api/bookings`         | Create a new booking       |

### Example POST /api/bookings body:
```json
{
  "listingId": "1",
  "checkIn": "2025-06-01",
  "checkOut": "2025-06-07",
  "guests": 2
}
```

---

## 🧠 How Data Flows (for beginners)

```
User visits /listing/1
        ↓
ListingPage component loads
        ↓
useEffect calls getListingById("1") from lib/api.ts
        ↓
Axios sends GET request to /api/listings/1
        ↓
app/api/listings/[id]/route.ts handles the request
        ↓
Finds listing in lib/data.ts and returns JSON
        ↓
Axios receives data, component renders the listing
```

---

## 🎨 Pages Overview

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Grid of all listings with category filter |
| Search | `/search` | Filter by location, dates, guests |
| Listing Detail | `/listing/[id]` | Full listing info + booking form |
| My Trips | `/bookings` | List of all your bookings |

---

## 💡 Key Concepts Used

### API Route (Next.js built-in backend)
```ts
// app/api/listings/route.ts
export async function GET(request: NextRequest) {
  return NextResponse.json(listings); // returns JSON
}
```

### Axios API Call (frontend)
```ts
// lib/api.ts
export async function getListings() {
  const { data } = await axios.get("/api/listings");
  return data;
}
```

### Using the API in a component
```tsx
// In any page component
useEffect(() => {
  getListings().then(data => setListings(data));
}, []);
```

---

## 🔧 Customization

- **Add more listings** → Edit `lib/data.ts`
- **Change colors** → Edit `app/globals.css` and Tailwind classes
- **Add a real database** → Replace `lib/data.ts` with Prisma or MongoDB
- **Add authentication** → Integrate NextAuth.js

---

## 📦 Tech Stack Explained

| Tech | Why we use it |
|------|---------------|
| Next.js | React + server + API routes in one framework |
| TypeScript | Catches bugs before they happen with types |
| Tailwind CSS | Style with class names directly in HTML |
| Axios | Easier `fetch` with error handling built in |
