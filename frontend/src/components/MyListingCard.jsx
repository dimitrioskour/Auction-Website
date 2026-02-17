import { useEffect, useState } from "react";
import getTimeStatus from "../utils/getTimeStatus.js";
import RatingModal from "./RatingModal.jsx";

export default function MyListingCard({ item, navigate, onEdit, onDelete }) {
  const [now, setNow] = useState(new Date());
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [hasRated, setHasRated] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000); //update every second

    return () => clearInterval(interval); //cleanup on unmount
  }, []);

  useEffect(() => {
    const ratedListings = JSON.parse(localStorage.getItem("ratedListings") || "[]");
    setHasRated(ratedListings.includes(item.id));
  }, [item.id]);

  const timeInfo = getTimeStatus(item.start, item.end, now); //pass current time
  const isSold = !!item.buyerId;

  const statusColor =
    timeInfo.status === "ended"
      ? "bg-gray-300 text-gray-700"
      : timeInfo.status === "upcoming"
      ? "bg-blue-100 text-blue-600"
      : timeInfo.diff < 30 * 60 * 1000
      ? "bg-red-100 text-red-600 animate-pulse"
      : "bg-green-100 text-green-600";

  const handleRatingComplete = () => {
    const ratedListings = JSON.parse(localStorage.getItem("ratedListings") || "[]");
    ratedListings.push(item.id);
    localStorage.setItem("ratedListings", JSON.stringify(ratedListings));
    setHasRated(true);
    setShowRatingModal(false);
  };

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition transform">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold">{item.name}</h2>
        <span className={`px-2 py-1 rounded text-xs font-semibold ${statusColor}`}>
          {isSold ? "Sold" : timeInfo.label}
        </span>
      </div>

      <div className="w-full h-40 bg-gray-200 mb-3 flex items-center justify-center">
        <span className="text-gray-500">[Image here]</span>
      </div>

      <div className="text-sm text-gray-700 mb-3">
        <p>Current Price: <span className="font-semibold">€{item.currently}</span></p>
        {item.buyPrice && (
          <p>Buy Now: <span className="font-semibold">€{item.buyPrice}</span></p>
        )}
        <p>Bids: <span className="font-semibold">{item.numBids}</span></p>
        {isSold && (
          <div className="flex items-center gap-2">
            <p>Buyer ID: <span className="font-semibold">{item.buyerId}</span></p>
            {hasRated ? (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Rated</span>
            ) : (
              <button
                onClick={() => setShowRatingModal(true)}
                className="text-sm text-yellow-600 hover:underline"
              >
                Rate Buyer
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t">
        <button
          onClick={() => navigate(`/listing/${item.id}`)}
          className="text-sm text-primary hover:underline"
        >
          View
        </button>

        {!isSold && (
          <>
            <button
              onClick={() => onEdit(item.id)}
              className="text-sm text-blue-600 hover:underline"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(item.id)}
              className="text-sm text-red-600 hover:underline"
            >
              Delete
            </button>
          </>
        )}
      </div>

      {showRatingModal && (
        <RatingModal
          targetUserId={item.buyerId}
          context="buyer"
          onClose={handleRatingComplete}
        />
      )}
    </div>
  );
}

