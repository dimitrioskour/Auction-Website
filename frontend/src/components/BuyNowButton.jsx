import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buyNow, getListingById } from '../api/listingService';
import { useAuth } from '../hooks/useAuth';

export default function BuyNowButton({ itemId, buyPrice, sellerId, auctionStatus, setItem }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  if (!buyPrice || auctionStatus !== "active" || user?.id === sellerId) return null;

  const handleBuyNow = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    setLoading(true);
    try {
      await buyNow(itemId);
      const updated = await getListingById(itemId);
      setItem(updated);
      alert("Purchase successful!");
    } catch (err) {
      alert(err.message || "Failed to complete purchase.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuyNow}
      disabled={loading}
      className="mt-4 px-6 py-2 bg-primary text-white rounded hover:bg-hover transition disabled:opacity-50"
    >
      {loading ? "Processing..." : `Buy Now for €${buyPrice}`}
    </button>
  );
}
