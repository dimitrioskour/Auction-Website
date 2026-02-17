import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { categoryMap, formatLabel } from "../utils/categoriesFormat.js";

export default function CategoryGrid() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(null);
  const timeoutRef = useRef(null);

  const handleSelect = (cat, sub) => {
    const params = new URLSearchParams({
      category: cat,
      subcategory: sub || "",
      status: "active",
    });
    navigate(`/browse?${params.toString()}`);
  };

  const handleMouseEnter = (cat) => {
    clearTimeout(timeoutRef.current);
    setExpanded(cat);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setExpanded(null), 200);
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Browse by Category
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {Object.keys(categoryMap).map((cat) => (
          <div
            key={cat}
            className="relative bg-white border rounded-lg shadow hover:shadow-md transition p-4 cursor-pointer"
            onClick={() => handleSelect(cat, "")}
            onMouseEnter={() => handleMouseEnter(cat)}
            onMouseLeave={handleMouseLeave}
          >
            <div className="font-semibold text-gray-800 mb-2">
              {formatLabel(cat)}
            </div>

            {/* Subcategories dropdown */}
            {expanded === cat && categoryMap[cat].length > 0 && (
              <div
                className="absolute left-0 top-full mt-2 bg-white border rounded shadow-lg z-30 min-w-[160px] max-h-64 overflow-y-auto"
                onMouseEnter={() => clearTimeout(timeoutRef.current)}
                onMouseLeave={handleMouseLeave}
              >
                {categoryMap[cat].map((sub) => (
                  <div
                    key={sub}
                    className="px-4 py-2 text-sm text-gray-600 hover:bg-teal-50 hover:text-teal-700 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect(cat, sub);
                    }}
                  >
                    {formatLabel(sub)}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}