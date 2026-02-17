import { useState, useEffect, useRef } from 'react';
import { categoryMap, formatLabel } from '../utils/categoriesFormat.js';

function CategoryBlock({ onSelect }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const [popupPosition, setPopupPosition] = useState('top');
  const hideTimer = useRef(null);
  const categoryRefs = useRef({});

  const handleMouseEnter = (cat) => {
    clearTimeout(hideTimer.current);
    setActiveCategory(cat);

    const rect = categoryRefs.current[cat]?.getBoundingClientRect();
    const popupHeight = categoryMap[cat].length * 40; //40px per item
    const spaceBelow = window.innerHeight - rect.bottom;

    if (spaceBelow < popupHeight + 20) {
      setPopupPosition('bottom');
    } else {
      setPopupPosition('top');
    }
  };

  const handleMouseLeave = () => {
    hideTimer.current = setTimeout(() => {
      setActiveCategory(null);
    }, 200);
  };

  const handlePopupEnter = () => {
    clearTimeout(hideTimer.current);
  };

  const handlePopupLeave = () => {
    hideTimer.current = setTimeout(() => {
      setActiveCategory(null);
    }, 200);
  };

  return (
    <div className="relative flex space-x-6">
      <div className="flex flex-col space-y-2">
        {Object.keys(categoryMap).map((cat) => (
          <div
            key={cat}
            className="relative"
            ref={(el) => (categoryRefs.current[cat] = el)}
            onMouseEnter={() => handleMouseEnter(cat)}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="px-4 py-2 rounded cursor-pointer hover:bg-gray-100"
              onClick={() => onSelect?.(cat, '')}
            >
              {formatLabel(cat)}
            </div>

            {activeCategory === cat && categoryMap[cat].length > 0 && (
              <div
                className={`absolute left-full ml-2 bg-white border rounded shadow-lg z-10 min-w-[160px] max-h-[calc(100vh-40px)] overflow-y-auto ${
                  popupPosition === 'bottom' ? 'bottom-0' : 'top-0'
                }`}
                onMouseEnter={handlePopupEnter}
                onMouseLeave={handlePopupLeave}
              >
                {categoryMap[cat].map((sub) => (
                  <div
                    key={sub}
                    className="px-4 py-2 cursor-pointer hover:bg-gray-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelect?.(cat, sub);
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
    </div>
  );
}
export default CategoryBlock;