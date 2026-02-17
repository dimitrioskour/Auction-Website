import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getListingById, updateListing } from '../api/listingService';
import { useAuth } from '../hooks/useAuth';

export default function EditListingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [item, setItem] = useState(null);
  const [form, setForm] = useState({
    description: '',
    buyPrice: '',
    location: '',
    country: '',
    start: undefined,
    currently: '',
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchItem() {
      const data = await getListingById(id);
      setItem(data);
      setForm({
        description: data.description || '',
        buyPrice: data.buyPrice || '',
        location: data.location || '',
        country: data.country || '',
        start: data.start ? data.start.slice(0, 16) : undefined,
        currently: data.currently || '',
      });
    }
    fetchItem();
  }, [id]);

  const isLocked = item?.numBids > 0 && user?.role !== 'ADMIN';

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const buy = parseFloat(form.buyPrice);
    const current = parseFloat(form.currently);

    if (!isLocked && buy && current && buy < current) {
      setError("Buy price cannot be lower than current highest bid.");
      setLoading(false);
      return;
    }

    const payload = isLocked
      ? { description: form.description }
      : {
          description: form.description,
          buyPrice: buy || undefined,
          location: form.location || undefined,
          country: form.country || undefined,
          start: form.start ? new Date(form.start).toISOString() : undefined,
          currently: current || undefined,
        };

    try {
      await updateListing(id, payload);
      navigate(`/listing/${id}`);
    } catch (err) {
      setError(err.message || "Failed to update listing.");
    } finally {
      setLoading(false);
    }
  };

  if (!item) return <div className="text-center mt-10">Loading listing...</div>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Edit Listing</h2>

      {isLocked ? (
        <div className="text-yellow-600 text-sm mb-4">
          This item has received bids. Only the description can be edited.
        </div>
      ) : (
        <div className="text-green-600 text-sm mb-4">
          All fields are editable.
        </div>
      )}

      {error && <div className="text-red-600 mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium">Description</span>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            className="w-full border p-2 rounded h-24"
            maxLength={2000}
          />
        </label>

        {!isLocked && (
          <>
            <label className="block">
              <span className="text-sm font-medium">Buy Price (€)</span>
              <input
                type="number"
                name="buyPrice"
                value={form.buyPrice}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Location</span>
              <input
                type="text"
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                maxLength={255}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Country</span>
              <input
                type="text"
                name="country"
                value={form.country}
                onChange={handleChange}
                className="w-full border p-2 rounded"
                maxLength={255}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Start Date</span>
              <input
                type="datetime-local"
                name="start"
                value={form.start || ''}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Starting Price (€)</span>
              <input
                type="number"
                name="currently"
                value={form.currently}
                onChange={handleChange}
                className="w-full border p-2 rounded"
              />
            </label>
          </>
        )}

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : "Update Listing"}
        </button>
      </form>
    </div>
  );
}
