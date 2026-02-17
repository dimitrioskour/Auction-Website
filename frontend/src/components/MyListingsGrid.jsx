import MyListingCard from './MyListingCard';

export default function MyListingsGrid({ listings, navigate, onEdit, onDelete }) {
  if (!listings || listings.length === 0) {
    return (
      <div className="flex justify-center py-20 text-gray-500 text-lg">
        You haven’t posted any listings yet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {listings.map((item) => (
        <MyListingCard
          key={item.id}
          item={item}
          navigate={navigate}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
