import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchListings, exportListingsAsXML } from "../api/listingService";

const AdminListingsPage = () => {
  const [listings, setListings] = useState({ listings: [] });
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchListings() {
      try {
        const data = await searchListings();
        setListings(data || { listings: [] });
      } catch (err) {
        console.error("Failed to fetch listings:", err);
        setListings({ listings: [] });
      }
    }
    fetchListings();
  }, []);

  return (
    <div className="p-6 bg-dark text-light min-h-screen">
      <h1 className="text-3xl font-bold text-primary mb-4">Listing Management</h1>

      <table className="w-full mt-6 bg-graydark rounded shadow">
        <thead>
          <tr className="text-left border-b border-gray-700">
            <th className="p-3">Title</th>
            <th className="p-3">Category</th>
            <th className="p-3">Status</th>
            <th className="p-3">Seller</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(listings.listings) && listings.listings.length > 0 ? (
            (() => {
              const rows = [];
              for (let i = 0; i < listings.listings.length; i++) {
                const l = listings.listings[i];
                rows.push(
                  <tr
                    key={l.id || i}
                    className="border-b border-gray-700 cursor-pointer hover:bg-gray-800 transition"
                    onClick={() => navigate(`/listing/${l.id}`)}
                  >
                    <td className="p-3">{l.name}</td>
                    <td className="p-3">{l.category}</td>
                    <td className="p-3">{l.status}</td>
                    <td className="p-3">{l.sellerId || "—"}</td>
                  </tr>
                );
              }
              return rows;
            })()
          ) : (
            <tr>
              <td colSpan="4" className="p-4 text-center text-gray-400">
                Wow, such empty.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminListingsPage;
