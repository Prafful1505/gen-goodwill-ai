import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FilterBar from './components/FilterBar';
import CreatorGrid from './components/CreatorGrid';
import AuthModal from './components/AuthModal';
import Footer from './components/Footer';
import { useAuth } from './hooks/useAuth';
import { useCreators } from './hooks/useCreators';

function App() {
  const { isAuthenticated, showAuthModal, setShowAuthModal } = useAuth();
  const { creators, loading, loadMore, hasMore, filters, setFilters } = useCreators();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <FilterBar filters={filters} onFiltersChange={setFilters} />
        <CreatorGrid 
          creators={creators}
          loading={loading}
          onLoadMore={loadMore}
          hasMore={hasMore}
          onAuthRequired={() => setShowAuthModal(true)}
        />
      </main>
      
      <Footer />
      
      {showAuthModal && (
        <AuthModal onClose={() => setShowAuthModal(false)} />
      )}
    </div>
  );
}

export default App;