import ListingCard from "./ListingCard";

export default function ListingsGrid({ listings, navigate }) {
  if (!listings || listings.length === 0) {
    return <div className="flex items-center justify-center py-20">
      <p className="text-2xl font-bold">Wow, such empty</p>
    </div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {listings.map((item) => (
        <ListingCard key={item.id} item={item} navigate={navigate} />
      ))}
    </div>
  );
}
