import { useEffect, useState } from "react";
import RatingModal from "./RatingModal.jsx";
import { formatLabel } from "../utils/categoriesFormat.js";

export default function PurchaseCard({ item }) {
  const [hasRated, setHasRated] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);

  useEffect(() => {
    const ratedSellers = JSON.parse(localStorage.getItem("ratedSellers") || "[]");
    setHasRated(ratedSellers.includes(item.sellerId));
  }, [item.sellerId]);

  const handleRatingComplete = () => {
    const ratedSellers = JSON.parse(localStorage.getItem("ratedSellers") || "[]");
    ratedSellers.push(item.sellerId);
    localStorage.setItem("ratedSellers", JSON.stringify(ratedSellers));
    setHasRated(true);
    setShowRatingModal(false);
  };

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-md transition">
      <h2 className="text-lg font-bold mb-1">{item.name}</h2>

      <p className="text-sm text-gray-600 mb-2">
        Category: {formatLabel(item.category)} / {formatLabel(item.subcategory)}
      </p>

      <p className="text-sm text-gray-700">
        Final Price: <span className="font-semibold">€{item.currently}</span>
      </p>

      <div className="text-sm text-gray-700 flex items-center gap-2">
        <span>Seller ID: <span className="font-semibold">{item.sellerId}</span></span>
        {hasRated ? (
          <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Rated</span>
        ) : (
          <button
            onClick={() => setShowRatingModal(true)}
            className="text-sm text-yellow-600 hover:underline"
          >
            Rate Seller
          </button>
        )}
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Ended: {new Date(item.end).toLocaleString()}
      </p>

      {showRatingModal && (
        <RatingModal
          targetUserId={item.sellerId}
          context="seller"
          onClose={handleRatingComplete}
        />
      )}
    </div>
  );
}

