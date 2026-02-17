import { useEffect, useState } from 'react';
import { getMyPurchases } from '../api/listingService';
import PurchaseCard from '../components/PurchaseCard';

export default function MyPurchasesPage() {
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const data = await getMyPurchases();
        setPurchases(data.purchases || []);
      } catch (err) {
        setError('Failed to load your purchases.');
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  return (
    <div className="px-4 mt-10 space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Purchases</h1>

      {loading ? (
        <div className="py-20 text-center text-gray-500">Loading your purchases…</div>
      ) : error ? (
        <div className="py-20 text-center text-red-500">{error}</div>
      ) : purchases.length === 0 ? (
        <div className="py-20 text-center text-gray-500">You haven’t purchased anything yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {purchases.map((item) => (
            <PurchaseCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
