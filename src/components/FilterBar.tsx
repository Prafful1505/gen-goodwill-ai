import React from 'react';

interface FilterBarProps {
  filters: {
    sort: string;
    brand: string;
  };
  onFiltersChange: (filters: any) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ filters, onFiltersChange }) => {
  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'popular', label: 'Popular' },
    { value: 'followers-desc', label: 'Followers ↑' },
    { value: 'followers-asc', label: 'Followers ↓' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-start py-4 space-x-6">
          {/* Sort Options */}
          <div className="flex items-center space-x-1">
            {sortOptions.map((option) => (
              <button
                key={option.value}
                onClick={() => onFiltersChange({ ...filters, sort: option.value })}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                  filters.sort === option.value
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:text-blue-600 hover:bg-gray-100'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;