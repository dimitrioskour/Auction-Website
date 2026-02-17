import { useState } from 'react';
import { placeBid, getListingById } from '../api/listingService'; // You’ll create this service
import { useAuth } from '../hooks/useAuth'; // Optional: for user info
import { useNavigate } from 'react-router-dom';

export default function BidBox({ itemId, currentPrice, buyPrice, sellerId, auctionStatus , setitem}) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

    const handleBid = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccess(null);

        if (!user) {
  navigate('/login');
  return;
}

if (user.id === sellerId) {
  setError("You cannot bid on your own item.");
  return;
}

    setLoading(true);
    try {
        const bidAmount = parseFloat(amount);
        if (isNaN(bidAmount) || bidAmount <= 0) {
            throw new Error("Please enter a valid bid amount.");
        }

        const res = await placeBid(itemId, bidAmount);
        setSuccess("Bid placed successfully!");
        setAmount('');

        const updated = await getListingById(itemId);
        setItem(updated);
    } catch (err) {
        setError(err.message || "Failed to place bid.");
    } finally {
        setLoading(false);
    }
    };

  const isOwnItem = user?.id === sellerId;
  const isExpired = auctionStatus === "ended";
  const isUpcoming = auctionStatus === "upcoming";

  return (
    <div className="mt-6 p-4 border rounded shadow space-y-4">
      <h2 className="text-lg font-semibold text-gray-800">Place a Bid</h2>

      {isOwnItem ? (
        <p className="text-red-600">You cannot bid on your own item.</p>
      ) : isExpired ? (
        <p className="text-gray-500">This auction has ended.</p>
      ) : isUpcoming ? (
        <p className="text-blue-600">Auction has not started yet.</p>
      ) : (
        <form onSubmit={handleBid} className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Your Bid (€)</label>
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full border px-3 py-2 rounded"
              placeholder={`Minimum: €${currentPrice + 1}`}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            {loading ? "Placing bid…" : "Place Bid"}
          </button>

          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-600 text-sm">{success}</p>}
        </form>
      )}
    </div>
  );
}
