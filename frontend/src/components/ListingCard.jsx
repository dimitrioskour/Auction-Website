import { useEffect, useState } from "react";
import getTimeStatus from "../utils/getTimeStatus.js";
import { Link } from 'react-router-dom';

export default function ListingCard({ item, navigate, }) {
  const [timeInfo, setTimeInfo] = useState(getTimeStatus(item.start, item.end));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeInfo(getTimeStatus(item.start, item.end));
    }, 1000);
    return () => clearInterval(timer);
  }, [item.start, item.end]);

  const isEndingSoon = timeInfo.status === "active" && timeInfo.diff < 30 * 60 * 1000;

  return (
    <div
      onClick={() => navigate(`/listing/${item.id}`)}
      className="cursor-pointer border rounded-lg p-4 shadow hover:shadow-lg hover:scale-[1.02] transition transform"
    >
      <h2 className="text-center text-lg font-bold mb-2">{item.name}</h2>

      <div className="w-full h-40 bg-gray-200 mb-3 flex items-center justify-center">
        <span className="text-gray-500">[Image here]</span>
      </div>

      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-sm text-gray-600">Price</p>
          <p className="font-semibold">${item.currently}</p>
          {item.buyPrice && (
            <>
              <p className="text-sm text-gray-600">Buy Now</p>
              <p className="font-semibold">${item.buyPrice}</p>
            </>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center text-sm text-gray-600 border-t pt-2">
        <span>{item.seller.username}</span>
        <span>⭐ {item.seller.salesRating ?? "4.5"} ({item.seller.salesCount ?? 120} sales)</span>
      </div>

      <p
        className={`mt-2 text-center font-semibold ${
          timeInfo.status === "ended"
            ? "text-gray-500"
            : timeInfo.status === "upcoming"
            ? "text-blue-600"
            : isEndingSoon
            ? "text-red-600 animate-pulse"
            : "text-green-600"
        }`}
      >
        {timeInfo.label}
      </p>
    </div>
  );
}
