import { formatLabel } from '../utils/categoriesFormat.js';

function Breadcrumbs({ category, subcategory }) {
  if (!category && !subcategory) return null;

  return (
    <nav className="text-sm text-gray-600">
      <ol className="flex space-x-2 items-center">
        {category && (
          <li>
            <span className="text-primary font-medium">
              {formatLabel(category)}
            </span>
          </li>
        )}
        {subcategory && (
          <>
            <li>
              <span>/</span>
            </li>
            <li>
              <span className="text-gray-800 font-semibold">
                {formatLabel(subcategory)}
              </span>
            </li>
          </>
        )}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;