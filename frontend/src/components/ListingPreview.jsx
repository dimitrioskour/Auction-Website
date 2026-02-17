import { useEffect, useState } from "react";
import { getListings } from "../api/listingService.js"; // adjust to your API

export default function HomePage() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    async function fetchListings() {
      try {
        const data = await getListings({ limit: 6 }); // preview only
        setListings(data);
      } catch (err) {
        console.error("Failed to fetch listings:", err);
      }
    }
    fetchListings();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-teal-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
          Discover Unique Listings
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
          Buy, sell, and explore items from trusted sellers in our community.
        </p>
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition">
          Browse All Listings
        </button>
      </section>

      {/* Listings Preview */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Featured Listings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {listings.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col"
            >
              <div className="h-40 bg-gray-200 rounded mb-4 flex items-center justify-center">
                <span className="text-gray-400">[Image]</span>
              </div>
              <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
              <p className="text-gray-600 text-sm flex-1">{item.description?.slice(0, 60)}...</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-teal-600 font-bold">€{item.currently}</span>
                <button className="text-sm bg-blue-900 text-white px-3 py-1 rounded hover:bg-blue-800">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-6 mt-12">
        <p>&copy; {new Date().getFullYear()} Marketplace. All rights reserved.</p>
      </footer>
    </div>
  );
}