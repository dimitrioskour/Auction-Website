import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { categoryMap, formatLabel } from '../utils/categoriesFormat';
import { createListing } from '../api/listingService.js';

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    subcategory: '',
    firstBid: '',
    buyPrice: '',
    location: '',
    country: '',
    start: '',
    end: '',
    description: '',
  });

  const [errors, setErrors] = useState({});
  const [subcategories, setSubcategories] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (name === 'category') {
      setSubcategories(categoryMap[value] || []);
      setFormData((prev) => ({ ...prev, subcategory: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
  // Optional: basic frontend checks
  if (!formData.name || !formData.category || !formData.subcategory || !formData.firstBid || !formData.start || !formData.end) {
    throw new Error("Please fill in all required fields.");
  }

  await createListing(formData); // backend will validate everything
  navigate('/my-listings');
} catch (err) {
  if (err.message.includes("Subcategory") || err.message.includes("Buy price")) {
    alert(err.message); // backend validation error
  } else {
    console.error("Create listing error:", err);
    alert("Failed to create listing.");
  }
}
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Create New Listing</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block font-medium">Item Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
        </div>

        {/* Category */}
        <div>
          <label className="block font-medium">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="">Select category</option>
            {Object.keys(categoryMap).map((cat) => (
              <option key={cat} value={cat}>{formatLabel(cat)}</option>
            ))}
          </select>
          {errors.category && <p className="text-red-500 text-sm">{errors.category}</p>}
        </div>

        {/* Subcategory */}
        <div>
          <label className="block font-medium">Subcategory</label>
          <select
            name="subcategory"
            value={formData.subcategory}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            disabled={!formData.category}
          >
            <option value="">Select subcategory</option>
            {subcategories.map((sub) => (
              <option key={sub} value={sub}>{formatLabel(sub)}</option>
            ))}
          </select>
          {errors.subcategory && <p className="text-red-500 text-sm">{errors.subcategory}</p>}
        </div>

        {/* First Bid & Buy Price */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">First Bid (€)</label>
            <input
              name="firstBid"
              type="number"
              value={formData.firstBid}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
            {errors.firstBid && <p className="text-red-500 text-sm">{errors.firstBid}</p>}
          </div>
          <div>
            <label className="block font-medium">Buy Price (€)</label>
            <input
              name="buyPrice"
              type="number"
              value={formData.buyPrice}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
            {errors.buyPrice && <p className="text-red-500 text-sm">{errors.buyPrice}</p>}
          </div>
        </div>

        {/* Location & Country */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block font-medium">Country</label>
            <input
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
          </div>
        </div>

        {/* Start & End Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium">Start Date</label>
            <input
              name="start"
              type="datetime-local"
              value={formData.start}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
            {errors.start && <p className="text-red-500 text-sm">{errors.start}</p>}
          </div>
          <div>
            <label className="block font-medium">End Date</label>
            <input
              name="end"
              type="datetime-local"
              value={formData.end}
              onChange={handleChange}
              className="w-full border px-3 py-2 rounded"
            />
            {errors.end && <p className="text-red-500 text-sm">{errors.end}</p>}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
            rows={4}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Create Listing
        </button>
      </form>
    </div>
  );
}
