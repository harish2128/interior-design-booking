import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import DesignCard from '../../components/DesignCard/DesignCard';
import DesignFilters from '../../components/DesignFilters/DesignFilters';
import { categories } from '../../data/designs';
import { getDesigns } from '../../services/api';
import './Designs.css';

function Designs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const categoryParam = searchParams.get('category') || 'All';
  const selectedCategory = categories.includes(categoryParam) ? categoryParam : 'All';
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    let isMounted = true;
    getDesigns()
      .then((data) => {
        if (isMounted) {
          setDesigns(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load designs. Please try again.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Update URL search parameters when filters change (without reload)
  const handleCategoryChange = (category) => {
    const newParams = new URLSearchParams(searchParams);
    if (category === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleSearchChange = (query) => {
    const newParams = new URLSearchParams(searchParams);
    if (!query.trim()) {
      newParams.delete('search');
    } else {
      newParams.set('search', query);
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleClearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  // Filter designs dynamically by Category and Search Term (title, category, style)
  const filteredDesigns = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return designs.filter((design) => {
      // Category check
      const matchesCategory =
        selectedCategory === 'All' ||
        design.category.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;

      // Search query check across title, category, and style
      if (!query) return true;

      const titleMatch = design.title.toLowerCase().includes(query);
      const categoryMatch = design.category.toLowerCase().includes(query);
      const styleMatch = design.style.toLowerCase().includes(query);
      const designerMatch = design.designer ? design.designer.toLowerCase().includes(query) : false;

      return titleMatch || categoryMatch || styleMatch || designerMatch;
    });
  }, [selectedCategory, searchQuery, designs]);

  return (
    <div className="designs-page">
      {/* 1. Page Hero Header (Minimal & Premium) */}
      <header className="designs-hero bg-warm py-5 border-bottom">
        <div className="container py-lg-3">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-2">
                EXPLORE OUR WORK
              </span>
              <h1 className="display-5 text-serif fw-bold text-main mb-3">
                Find Inspiration For Every Space
              </h1>
              <div className="w-15 mx-auto bg-accent mb-3" style={{ height: '2px', width: '60px' }}></div>
              <p className="lead text-muted mx-auto mb-0" style={{ maxWidth: '640px', fontSize: '1.05rem' }}>
                Explore carefully selected interior design ideas for living rooms, bedrooms, kitchens and bathrooms.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Gallery Content Section */}
      <section className="section-padding bg-white pt-5">
        <div className="container">
          {/* Filter & Search Bar */}
          <DesignFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onClearFilters={handleClearFilters}
            totalResults={filteredDesigns.length}
          />

          {/* Design Grid */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-accent mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted">Loading designs...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger text-center py-4" role="alert">
              <h4 className="alert-heading text-serif fw-bold mb-2">Unavailable</h4>
              <p className="mb-0">{error}</p>
            </div>
          ) : filteredDesigns.length > 0 ? (
            <div className="row g-4 design-cards-grid">
              {filteredDesigns.map((design) => (
                <div key={design.id} className="col-12 col-md-6 col-lg-4 d-flex">
                  <DesignCard design={design} />
                </div>
              ))}
            </div>
          ) : (
            /* 3. Empty Search / Filter State */
            <div className="empty-designs-state text-center py-5 my-4">
              <div className="empty-icon-wrapper mb-3 mx-auto">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path 
                    d="M10 14L12 12M12 12L14 10M12 12L10 10M12 12L14 14" 
                    stroke="var(--color-accent)" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M3 11C3 7.22876 3 5.34315 4.17157 4.17157C5.34315 3 7.22876 3 11 3H13C16.7712 3 18.6569 3 19.8284 4.17157C21 5.34315 21 7.22876 21 11V13C21 16.7712 21 18.6569 19.8284 19.8284C18.6569 21 16.7712 21 13 21H11C7.22876 21 5.34315 21 4.17157 19.8284C3 18.6569 3 16.7712 3 13V11Z" 
                    stroke="#8c867c" 
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
              <h2 className="h4 text-serif fw-bold text-main mb-2">No designs found</h2>
              <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
                Try another category or search term.
              </p>
              <button 
                type="button" 
                className="btn btn-luxury px-4 py-2 fs-7"
                onClick={handleClearFilters}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Designs;
