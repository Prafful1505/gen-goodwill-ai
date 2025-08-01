import React from 'react';
import CreatorCard from './CreatorCard';
import LoadingSpinner from './LoadingSpinner';
import { Creator } from '../types/creator';

interface CreatorGridProps {
  creators: Creator[];
  loading: boolean;
  onLoadMore: () => void;
  hasMore: boolean;
  onAuthRequired: () => void;
}

const CreatorGrid: React.FC<CreatorGridProps> = ({
  creators,
  loading,
  onLoadMore,
  hasMore,
  onAuthRequired,
}) => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Results Count */}
        <div className="mb-8">
          <p className="text-gray-600">
            Showing <span className="font-semibold">{creators.length}</span> creators
          </p>
        </div>

        {/* Creator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {creators.map((creator, index) => (
            <CreatorCard
              key={creator.id}
              creator={creator}
              onAuthRequired={onAuthRequired}
              index={index}
            />
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        )}

        {/* Load More Button */}
        {!loading && hasMore && (
          <div className="flex justify-center">
            <button
              onClick={onLoadMore}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 transform hover:scale-105"
            >
              LOAD MORE
            </button>
          </div>
        )}

        {/* End of Results */}
        {!loading && !hasMore && creators.length > 0 && (
          <div className="text-center py-8">
            <p className="text-gray-600">You've seen all available creators</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CreatorGrid;