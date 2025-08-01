import React, { useState, useEffect } from 'react';
import { Creator } from '../types/creator';
import { mockCreators } from '../data/mockCreators';

interface UseCreatorsReturn {
  creators: Creator[];
  loading: boolean;
  loadMore: () => void;
  hasMore: boolean;
  filters: {
    sort: string;
    brand: string;
  };
  setFilters: (filters: any) => void;
}

export const useCreators = (): UseCreatorsReturn => {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({
    sort: 'newest',
    brand: '',
  });

  const loadCreators = async (pageNum: number, reset = false) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const itemsPerPage = 9;
    const startIndex = (pageNum - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    
    let filteredCreators = [...mockCreators];
    
    // Apply brand filter
    if (filters.brand) {
      filteredCreators = filteredCreators.filter(creator => 
        creator.brandPartnerships.includes(filters.brand)
      );
    }
    
    // Apply sorting
    switch (filters.sort) {
      case 'popular':
        filteredCreators.sort((a, b) => b.metrics.engagement - a.metrics.engagement);
        break;
      case 'followers-desc':
        filteredCreators.sort((a, b) => b.metrics.followers - a.metrics.followers);
        break;
      case 'followers-asc':
        filteredCreators.sort((a, b) => a.metrics.followers - b.metrics.followers);
        break;
      default: // newest
        // Already in newest order
        break;
    }
    
    const newCreators = filteredCreators.slice(startIndex, endIndex);
    
    if (reset) {
      setCreators(newCreators);
    } else {
      setCreators(prev => [...prev, ...newCreators]);
    }
    
    setHasMore(endIndex < filteredCreators.length);
    setLoading(false);
  };

  useEffect(() => {
    setPage(1);
    loadCreators(1, true);
  }, [filters]);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadCreators(nextPage);
  };

  return {
    creators,
    loading,
    loadMore,
    hasMore,
    filters,
    setFilters,
  };
};