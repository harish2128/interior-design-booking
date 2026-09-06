import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import DesignCard from '../../components/DesignCard/DesignCard';
import DesignFilters from '../../components/DesignFilters/DesignFilters';
import { categories } from '../../data/designs';
import { getDesigns } from '../../services/api';
import designsHeroBg from '../../assets/designs_hero_bg.jpg';
import './Designs.css';

function Designs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [designs, setDesigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Active filters and viewing states
  const categoryParam = searchParams.get('category') || 'All';
  const selectedCategory = categories.includes(categoryParam) ? categoryParam : 'All';
  const searchQuery = searchParams.get('search') || '';
  const selectedStyle = searchParams.get('style') || 'All';
  const sortBy = searchParams.get('sort') || 'featured';
  const [viewMode, setViewMode] = useState('grid'); // 'grid' (3-col) or 'showcase' (2-col)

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

  // Update URL search parameters when filters change (without full page reload)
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

  const handleStyleChange = (style) => {
    const newParams = new URLSearchParams(searchParams);
    if (style === 'All') {
      newParams.delete('style');
    } else {
      newParams.set('style', style);
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleSortChange = (sortVal) => {
    const newParams = new URLSearchParams(searchParams);
    if (sortVal === 'featured') {
      newParams.delete('sort');
    } else {
      newParams.set('sort', sortVal);
    }
    setSearchParams(newParams, { replace: true });
  };

  const handleClearFilters = () => {
    setSearchParams({}, { replace: true });
  };

  // Compute category counts dynamically
  const categoryCounts = useMemo(() => {
    const counts = { All: designs.length };
    categories.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = designs.filter(
          (d) => d.category.toLowerCase() === cat.toLowerCase()
        ).length;
      }
    });
    return counts;
  }, [designs]);

  // Extract unique styles dynamically
  const availableStyles = useMemo(() => {
    const set = new Set();
    designs.forEach((d) => {
      if (d.style) set.add(d.style);
    });
    return Array.from(set);
  }, [designs]);

  // Filter & sort designs dynamically
  const filteredDesigns = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    // 1. Filter
    const filtered = designs.filter((design) => {
      // Category check
      const matchesCategory =
        selectedCategory === 'All' ||
        design.category.toLowerCase() === selectedCategory.toLowerCase();

      if (!matchesCategory) return false;

      // Style check
      const matchesStyle =
        selectedStyle === 'All' ||
        (design.style && design.style.toLowerCase() === selectedStyle.toLowerCase());

      if (!matchesStyle) return false;

      // Search query check across title, category, style, designer, and description
      if (!query) return true;

      const titleMatch = design.title.toLowerCase().includes(query);
      const categoryMatch = design.category.toLowerCase().includes(query);
      const styleMatch = design.style ? design.style.toLowerCase().includes(query) : false;
      const designerMatch = design.designer ? design.designer.toLowerCase().includes(query) : false;
      const descriptionMatch = design.description ? design.description.toLowerCase().includes(query) : false;

      return titleMatch || categoryMatch || styleMatch || designerMatch || descriptionMatch;
    });

    // 2. Sort
    return filtered.sort((a, b) => {
      if (sortBy === 'name-asc') {
        return a.title.localeCompare(b.title);
      }
      if (sortBy === 'size-desc') {
        const sizeA = parseInt(a.roomSize, 10) || 0;
        const sizeB = parseInt(b.roomSize, 10) || 0;
        return sizeB - sizeA;
      }
      if (sortBy === 'size-asc') {
        const sizeA = parseInt(a.roomSize, 10) || 0;
        const sizeB = parseInt(b.roomSize, 10) || 0;
        return sizeA - sizeB;
      }
      // default: featured natural order
      return a.id - b.id;
    });
  }, [selectedCategory, selectedStyle, searchQuery, sortBy, designs]);

  return (
    <div className="designs-page">
      {/* 1. Cinematic Architectural Hero Banner with Clear Background Image */}
      <header className="designs-hero position-relative overflow-hidden">
        {/* Crisp Architectural Background Image */}
        <div className="designs-hero-bg-wrapper">
          <img
            src={designsHeroBg}
            alt="Luxury Architectural Living Space - Interior Design Showcase"
            className="designs-hero-bg-img"
          />
          {/* Subtle Ambient Vignette Overlay - Keeps the interior architecture clearly visible */}
          <div className="designs-hero-overlay"></div>
        </div>

        {/* Hero Foreground Content */}
        <div className="container position-relative z-2 py-5 my-lg-4">
          <div className="row justify-content-center text-center">
            <div className="col-xl-9 col-lg-10">
              {/* Breadcrumb Indicator */}
              <nav aria-label="breadcrumb" className="mb-3 d-inline-block">
                <ol className="breadcrumb designs-breadcrumb px-3 py-1 rounded-pill mb-0">
                  <li className="breadcrumb-item">
                    <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
                  </li>
                  <li className="breadcrumb-item active text-white" aria-current="page">
                    Interior Designs
                  </li>
                </ol>
              </nav>

              {/* Exclusive Collection Badge */}
              <div className="mb-3">
                <span className="hero-collection-pill">
                  <span className="collection-dot"></span>
                  2026 ARCHITECTURAL COLLECTION
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="designs-hero-title text-serif fw-bold text-white mb-3">
                Find Inspiration For Every Space
              </h1>

              {/* Subtle Gold Accent Divider */}
              <div className="designs-gold-divider mx-auto mb-3"></div>

              {/* Subheading */}
              <p className="designs-hero-subtitle text-white-50 lead mx-auto mb-4">
                Explore meticulously curated interior spaces balancing warm architectural materials, bespoke millwork, and refined ambient lighting.
              </p>

              {/* Floating Architectural Stats Chips */}
              <div className="hero-stats-strip d-flex flex-wrap justify-content-center gap-3 mt-4 mb-3">
                <div className="hero-stat-card">
                  <span className="stat-value">16+</span>
                  <span className="stat-label">Curated Spaces</span>
                </div>
                <div className="hero-stat-card">
                  <span className="stat-value">4</span>
                  <span className="stat-label">Space Types</span>
                </div>
                <div className="hero-stat-card">
                  <span className="stat-value">100%</span>
                  <span className="stat-label">Bespoke Millwork</span>
                </div>
                <div className="hero-stat-card">
                  <span className="stat-value">★ 4.9</span>
                  <span className="stat-label">Client Rating</span>
                </div>
              </div>

              {/* Quick Space Category Jump */}
              <div className="hero-quick-categories mt-4 d-none d-md-flex align-items-center justify-content-center flex-wrap gap-2">
                <span className="text-white-50 fs-8 text-uppercase letter-spacing-wide me-2">Explore:</span>
                {categories.filter(c => c !== 'All').map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`btn-hero-category ${selectedCategory === cat ? 'active' : ''}`}
                    onClick={() => handleCategoryChange(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. Gallery & Filter Discovery Section */}
      <section className="section-padding designs-content-section">
        <div className="container">
          {/* Enhanced Filter & Discovery Bar */}
          <DesignFilters
            categories={categories}
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategoryChange}
            categoryCounts={categoryCounts}
            styles={availableStyles}
            selectedStyle={selectedStyle}
            onSelectStyle={handleStyleChange}
            sortBy={sortBy}
            onSortChange={handleSortChange}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            onClearFilters={handleClearFilters}
            totalResults={filteredDesigns.length}
          />

          {/* Design Grid & State Handlers */}
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-accent mb-3" role="status" style={{ width: '3rem', height: '3rem' }}>
                <span className="visually-hidden">Loading curated designs...</span>
              </div>
              <p className="text-muted fs-6">Loading curated architectural designs...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger text-center py-4 rounded-3 shadow-sm" role="alert">
              <h4 className="alert-heading text-serif fw-bold mb-2">Unavailable</h4>
              <p className="mb-0">{error}</p>
            </div>
          ) : filteredDesigns.length > 0 ? (
            <div className={`row g-4 design-cards-grid ${viewMode === 'showcase' ? 'view-showcase' : 'view-grid'}`}>
              {filteredDesigns.map((design) => (
                <div 
                  key={design.id} 
                  className={viewMode === 'showcase' ? 'col-12 col-md-6 d-flex' : 'col-12 col-md-6 col-lg-4 d-flex'}
                >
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
              <h2 className="h4 text-serif fw-bold text-main mb-2">No matching designs found</h2>
              <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
                We couldn&apos;t find any spaces matching your active filters. Try adjusting your search or category selection.
              </p>
              <button 
                type="button" 
                className="btn btn-luxury px-4 py-2 fs-7"
                onClick={handleClearFilters}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 3. Bottom Architectural Consultation Invitation Banner */}
      <section className="designs-cta-section position-relative overflow-hidden py-5">
        <div className="container position-relative z-2 py-4">
          <div className="designs-cta-card p-5 rounded-4 shadow-lg text-center mx-auto">
            <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-2">
              BESPOKE INTERIOR ARCHITECTURE
            </span>
            <h2 className="display-6 text-serif fw-bold text-white mb-3">
              Ready to Transform Your Living Space?
            </h2>
            <p className="lead text-white-50 mx-auto mb-4" style={{ maxWidth: '620px', fontSize: '1.05rem' }}>
              Schedule a private consultation with our award-winning interior designers to develop custom layout plans, select tactile materials, and oversee turnkey execution.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/contact" className="btn btn-luxury px-4 py-3">
                Book Design Consultation
              </Link>
              <Link to="/companies" className="btn btn-luxury-outline px-4 py-3 text-white border-white-50">
                Explore Design Studios
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Designs;
