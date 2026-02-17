import { useState } from "react";

const ListingSearchBar = ({ listings, onResults }) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const input = e.target.value;
    setQuery(input);

    const keywords = input.toLowerCase().split(" ").filter(Boolean);

    const filtered = listings.filter((listing) =>
      keywords.every((kw) =>
        listing.name?.toLowerCase().includes(kw) ||
        listing.description?.toLowerCase().includes(kw) ||
        listing.category?.toLowerCase().includes(kw)
      )
    );

    onResults(filtered);
  };

  return (
    <div className="mb-6">
      <input
        type="text"
        value={query}
        onChange={handleSearch}
        placeholder="Search listings..."
        className="w-full p-3 rounded bg-light text-dark focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
};

export default ListingSearchBar;
