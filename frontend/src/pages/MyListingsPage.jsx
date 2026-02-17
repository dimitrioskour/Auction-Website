import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MyListingsGrid from '../components/MyListingsGrid';
import { getMyListings, deleteListing } from '../api/listingService.js';

export default function MyListingsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const data = await getMyListings();
        setListings(data.listings || []);
      } catch (err) {
        setError('Failed to load your listings.');
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, []);

  const handleCreate = () => {
    navigate('/create-listing');
  };

  const handleEdit = (id) => {
    navigate(`/listings/${id}/edit`);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm("Are you sure you want to delete this listing?");
    if (!confirmed) return;

    try {
      await deleteListing(id);
      setListings((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      alert("Failed to delete listing.");
    }
  };

  return (
    <div className="px-4 mt-10 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">My Listings</h1>
        <button
          onClick={handleCreate}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          + Create Listing
        </button>
      </div>
      {loading ? (
        <div className="py-20 text-center text-gray-500">Loading your listings…</div>
      ) : error ? (
        <div className="py-20 text-center text-red-500">{error}</div>
      ) : (
        <MyListingsGrid
          listings={listings}
          navigate={navigate}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
