import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getListingById, deleteListing } from '../api/listingService.js';
import BidBox from '../components/BidBox';
import BuyNowButton from '../components/BuyNowButton.jsx';
import getTimeStatus from '../utils/getTimeStatus';
import { useAuth } from '../hooks/useAuth';
import { formatLabel} from '../utils/categoriesFormat.js';

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [item, setItem] = useState(null);
  const [prevPrice, setPrevPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function fetchListing() {
      try {
        const data = await getListingById(id);
        setItem(data);
      } catch (err) {
        console.error("Failed to fetch listing:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchListing();
  }, [id]);

  useEffect(() => {
    if (item) {
      setPrevPrice(item.currently);
    }
  }, [item?.currently]);

  if (loading) return <div className="p-10 text-center">Loading listing...</div>;
  if (!item) return <div className="p-10 text-center text-red-600">Listing not found.</div>;

  const timeInfo = getTimeStatus(item.start, item.end, now);
  const canEditOrDelete = user?.id === item.seller.id || user?.role === 'ADMIN';

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this listing?")) return;
    try {
      await deleteListing(item.id);
      navigate("/my-listings");
    } catch (err) {
      console.error("Failed to delete listing:", err);
      alert("Failed to delete listing.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800 text-center">{item.name}</h1>

      <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded shadow">
        <span className="text-gray-500 text-lg">[Image placeholder]</span>
      </div>

      <div className="text-center font-semibold text-sm mt-2">
        {timeInfo.status === "ended" ? (
          <span className="text-gray-500"> {timeInfo.label}</span>
        ) : timeInfo.status === "upcoming" ? (
          <span className="text-blue-600"> {timeInfo.label}</span>
        ) : timeInfo.diff < 30 * 60 * 1000 ? (
          <span className="text-red-600 animate-pulse"> {timeInfo.label}</span>
        ) : (
          <span className="text-green-600">⏳ {timeInfo.label}</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-700">Details</h2>
          <ul className="mt-2 space-y-1 text-gray-600">
            <li><strong>Category:</strong> {formatLabel(item.category)}</li>
            <li><strong>Subcategory:</strong> {formatLabel(item.subcategory)}</li>
            <li><strong>Location:</strong> {item.location ?? '—'}</li>
            <li><strong>Country:</strong> {item.country ?? '—'}</li>
            <li><strong>Start:</strong> {new Date(item.start).toLocaleString()}</li>
            <li><strong>End:</strong> {new Date(item.end).toLocaleString()}</li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-700">Pricing</h2>
          <ul className="mt-2 space-y-1 text-gray-600">
            <li>
              <strong>Current Bid:</strong>{' '}
              <span
                className={`transition-all duration-300 font-semibold ${
                  item.currently > prevPrice ? 'text-green-600 animate-pulse' : ''
                }`}
              >
                €{item.currently}
              </span>
            </li>
            <li><strong>First Bid:</strong> €{item.firstBid}</li>
            {item.buyPrice && (
              <li className="mt-3">
                <BuyNowButton
                  itemId={item.id}
                  buyPrice={item.buyPrice}
                  sellerId={item.seller.id}
                  auctionStatus={timeInfo.status}
                  setItem={setItem}
                />
              </li>
            )}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-700">Seller Info</h2>
        <p className="mt-2 text-gray-600">
          {item.seller.username} — ⭐ {item.seller.salesRating ?? "4.5"} ({item.seller.salesCount ?? 120} sales)
        </p>
      </div>

      {item.description && (
        <div>
          <h2 className="text-lg font-semibold text-gray-700">Description</h2>
          <p className="mt-2 text-gray-600 whitespace-pre-line">{item.description}</p>
        </div>
      )}

      {canEditOrDelete && (
        <div className="flex gap-4 mt-6">
          <button
            onClick={() => navigate(`/listings/${item.id}/edit`)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Edit Listing
          </button>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Delete Listing
          </button>
        </div>
      )}

      <BidBox
        itemId={item.id}
        currentPrice={item.currently}
        buyPrice={item.buyPrice}
        sellerId={item.seller.id}
        auctionStatus={timeInfo.status}
        setItem={setItem}
      />
    </div>
  );
}


