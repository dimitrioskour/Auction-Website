import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Breadcrumbs from '../components/Breadcrumps';
import CategoryBlock from '../components/CategoriesBlock';
import StatusButton from '../components/StatusButton';
import ListingsGrid from '../components/ListingsGrid';
import { searchListings } from '../api/listingService.js';
import ListingSearchBar from '../components/ListingSearchBar.jsx';

export default function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get('category') || '';
  const subcategory = searchParams.get('subcategory') || '';
  const status = searchParams.get('status') || 'active';

  const [listings, setListings] = useState([]);
  const [filteredListings, setFilteredListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSelect = (newCategory, newSubcategory) => {
    setSearchParams({
      category: newCategory,
      subcategory: newSubcategory,
      status,
    });
  };

  const handleStatusChange = (newStatus) => {
    setSearchParams({
      category,
      subcategory,
      status: newStatus.toLowerCase(),
    });
  };

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = { category, subcategory, status };
        const data = await searchListings(params);
        setListings(data.listings || []);
        setFilteredListings(data.listings || []);
      } catch (err) {
        setError('Failed to load listings');
      } finally {
        setLoading(false);
      }
    };

    fetchListings();
  }, [category, subcategory, status]);

  return (
    <div className="space-y-4 px-4 mt-10">
      {/* Top bar */}
      <div className="flex justify-between items-center py-2">
        <div className="flex items-center min-h-[36px]">
          <Breadcrumbs category={category} subcategory={subcategory} />
        </div>
        <div className="z-20">
          <StatusButton onStatusChange={handleStatusChange} />
        </div>
      </div>

      {/* Main layout: sidebar + grid */}
      <div className="flex gap-6">
        <div className="w-64 shrink-0">
          <CategoryBlock onSelect={handleSelect} />
        </div>

        <div className="flex-1 space-y-4">
          <ListingSearchBar listings={listings} onResults={setFilteredListings} />

          {loading ? (
            <div className="flex justify-center py-20 text-lg text-gray-500">Loading listings…</div>
          ) : error ? (
            <div className="flex justify-center py-20 text-red-500">{error}</div>
          ) : (
            <ListingsGrid listings={filteredListings} navigate={(path) => navigate(path)} />
          )}
        </div>
      </div>
    </div>
  );
}
