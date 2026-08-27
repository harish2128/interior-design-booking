import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { allDesignersList } from '../../data/companiesData';
import { getCompanies } from '../../services/api';
import { useCompare } from '../../hooks/useCompare';
import CompanyCard from '../../components/CompanyCard/CompanyCard';
import DesignerCard from '../../components/DesignerCard/DesignerCard';
import CompanyFilters from '../../components/CompanyFilters/CompanyFilters';
import CompareDrawer from '../../components/CompareDrawer/CompareDrawer';
import './Companies.css';

const DEFAULT_FILTERS = {
  search: '',
  specialty: 'All Specialties',
  priceTier: 'All Price Tiers',
  minRating: 'Any Rating',
  city: 'All Cities',
  sort: 'rating-desc',
};

function Companies({ defaultView = 'companies' }) {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState(defaultView); // 'companies' | 'designers'
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    getCompanies()
      .then((data) => {
        if (isMounted) {
          setCompanies(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load design studios. Please try again.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  const { compareIds, isInCompare, toggleCompare, removeFromCompare, clearCompare, canAddMore } = useCompare();

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleReset = () => setFilters(DEFAULT_FILTERS);

  // ── Apply company filters ──────────────────────────────────────────────────
  const filteredCompanies = useMemo(() => {
    let list = [...companies];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.specialty.toLowerCase().includes(q) ||
          c.styles.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (filters.specialty !== 'All Specialties') {
      list = list.filter((c) => c.specialty === filters.specialty);
    }

    if (filters.priceTier !== 'All Price Tiers') {
      list = list.filter((c) => c.priceTier === filters.priceTier);
    }

    if (filters.city !== 'All Cities') {
      list = list.filter((c) => c.city === filters.city);
    }

    if (filters.minRating !== 'Any Rating') {
      const minVal = parseFloat(filters.minRating);
      list = list.filter((c) => c.rating >= minVal);
    }

    list.sort((a, b) => {
      switch (filters.sort) {
        case 'rating-desc': return b.rating - a.rating;
        case 'projects-desc': return b.completedProjects - a.completedProjects;
        case 'price-asc': return a.startingPriceNum - b.startingPriceNum;
        case 'price-desc': return b.startingPriceNum - a.startingPriceNum;
        case 'name-asc': return a.name.localeCompare(b.name);
        default: return 0;
      }
    });

    return list;
  }, [filters, companies]);

  // ── Apply designer filters ─────────────────────────────────────────────────
  const filteredDesigners = useMemo(() => {
    let list = [...allDesignersList];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.studio.toLowerCase().includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.styles.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (filters.city !== 'All Cities') {
      list = list.filter((d) => d.city === filters.city);
    }

    if (filters.minRating !== 'Any Rating') {
      const minVal = parseFloat(filters.minRating);
      list = list.filter((d) => d.rating >= minVal);
    }

    list.sort((a, b) => {
      switch (filters.sort) {
        case 'rating-desc': return b.rating - a.rating;
        case 'projects-desc': return b.completedProjects - a.completedProjects;
        case 'name-asc': return a.name.localeCompare(b.name);
        default: return b.rating - a.rating;
      }
    });

    return list;
  }, [filters]);

  const displayList = viewMode === 'companies' ? filteredCompanies : filteredDesigners;
  const hasResults = displayList.length > 0;

  // Active filter chips for display
  const activeChips = [];
  if (filters.search) activeChips.push({ key: 'search', label: `"${filters.search}"` });
  if (filters.specialty !== 'All Specialties') activeChips.push({ key: 'specialty', label: filters.specialty });
  if (filters.priceTier !== 'All Price Tiers') activeChips.push({ key: 'priceTier', label: filters.priceTier });
  if (filters.minRating !== 'Any Rating') activeChips.push({ key: 'minRating', label: `★ ${filters.minRating}` });
  if (filters.city !== 'All Cities') activeChips.push({ key: 'city', label: filters.city });

  return (
    <div className="companies-page">
      {/* ── Hero Header ─────────────────────────────────────────────────────── */}
      <section className="companies-hero bg-warm border-bottom">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/designs" className="text-muted">Designs</Link></li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">
                {viewMode === 'companies' ? 'Design Studios' : 'Lead Designers'}
              </li>
            </ol>
          </nav>

          {/* Flow Steps */}
          <div className="journey-steps mb-5">
            <div className="journey-step journey-step--done">
              <span className="step-num">✓</span>
              <span className="step-name">Browse Designs</span>
            </div>
            <div className="journey-connector journey-connector--done" />
            <div className="journey-step journey-step--done">
              <span className="step-num">✓</span>
              <span className="step-name">Design Details</span>
            </div>
            <div className="journey-connector journey-connector--done" />
            <div className="journey-step journey-step--current">
              <span className="step-num">3</span>
              <span className="step-name">Studios & Designers</span>
            </div>
            <div className="journey-connector" />
            <div className="journey-step">
              <span className="step-num">4</span>
              <span className="step-name">Company Profile</span>
            </div>
            <div className="journey-connector" />
            <div className="journey-step">
              <span className="step-num">5</span>
              <span className="step-name">Compare</span>
            </div>
            <div className="journey-connector" />
            <div className="journey-step">
              <span className="step-num">6</span>
              <span className="step-name">Book</span>
            </div>
          </div>

          {/* Title */}
          <div className="row align-items-end g-4">
            <div className="col-lg-8">
              <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-2">
                Step 3 of 6 — Partner Selection
              </span>
              <h1 className="display-5 text-serif fw-bold text-main mb-3">
                {viewMode === 'companies'
                  ? 'Award-Winning Design Studios'
                  : 'Master Lead Designers'}
              </h1>
              <p className="lead text-muted mb-0" style={{ fontSize: '1rem', maxWidth: '560px' }}>
                {viewMode === 'companies'
                  ? 'Discover and compare India\'s finest interior design firms. Select up to 4 studios to compare side-by-side before booking your consultation.'
                  : 'Browse our curated roster of master designers. Each specialist brings a unique architectural voice and years of elite residential experience.'}
              </p>
            </div>

            {/* Partner Stats */}
            <div className="col-lg-4">
              <div className="companies-stats-bar d-flex gap-4 justify-content-lg-end">
                <div className="text-center">
                  <span className="d-block stat-big-num">{companies.length}+</span>
                  <span className="stat-big-label">Verified Studios</span>
                </div>
                <div className="text-center">
                  <span className="d-block stat-big-num">{allDesignersList.length}+</span>
                  <span className="stat-big-label">Lead Designers</span>
                </div>
                <div className="text-center">
                  <span className="d-block stat-big-num">900+</span>
                  <span className="stat-big-label">Projects Done</span>
                </div>
              </div>
            </div>
          </div>

          {/* View Switcher */}
          <div className="view-switcher mt-5 d-flex align-items-center gap-3 flex-wrap">
            <button
              type="button"
              id="btn-view-companies"
              className={`view-tab ${viewMode === 'companies' ? 'view-tab--active' : ''}`}
              onClick={() => setViewMode('companies')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="me-2">
                <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
                <rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
                <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
                <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
              </svg>
              Design Studios & Firms
              <span className="view-tab-count">{companies.length}</span>
            </button>
            <button
              type="button"
              id="btn-view-designers"
              className={`view-tab ${viewMode === 'designers' ? 'view-tab--active' : ''}`}
              onClick={() => setViewMode('designers')}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="me-2">
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/>
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              Independent Lead Designers
              <span className="view-tab-count">{allDesignersList.length}</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── Main Content: Filters + Grid ─────────────────────────────────────── */}
      <section className="companies-body section-padding bg-white" style={{ paddingBottom: compareIds.length > 0 ? '120px' : undefined }}>
        <div className="container">
          {/* Mobile filter toggle */}
          <div className="d-lg-none mb-4">
            <button
              type="button"
              className="btn-filter-toggle w-100"
              onClick={() => setFiltersOpen(!filtersOpen)}
              aria-expanded={filtersOpen}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="me-2">
                <path d="M3 6h18M7 12h10M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {filtersOpen ? 'Hide Filters' : 'Show Filters'}
              <span className="filter-toggle-count ms-2">
                {displayList.length} results
              </span>
            </button>
          </div>

          <div className="row g-5">
            {/* Sidebar Filters */}
            <div className={`col-lg-3 ${filtersOpen ? 'd-block' : 'd-none'} d-lg-block`}>
              <CompanyFilters
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                resultsCount={displayList.length}
                viewMode={viewMode}
              />
            </div>

            {/* Right: Active Chips + Grid */}
            <div className="col-lg-9">
              {/* Active Filter Chips */}
              {activeChips.length > 0 && (
                <div className="active-chips d-flex flex-wrap gap-2 mb-4 align-items-center">
                  <span className="chips-label text-muted">Active:</span>
                  {activeChips.map((chip) => (
                    <button
                      key={chip.key}
                      type="button"
                      className="active-chip"
                      onClick={() => {
                        const defaults = {
                          search: '',
                          specialty: 'All Specialties',
                          priceTier: 'All Price Tiers',
                          minRating: 'Any Rating',
                          city: 'All Cities',
                        };
                        handleFilterChange(chip.key, defaults[chip.key]);
                      }}
                    >
                      {chip.label}
                      <span className="chip-remove ms-1">×</span>
                    </button>
                  ))}
                  <button type="button" className="btn-clear-chips" onClick={handleReset}>
                    Clear all
                  </button>
                </div>
              )}

              {/* Compare Hint Banner */}
              {viewMode === 'companies' && (
                <div className="compare-hint-banner mb-4">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="me-2 flex-shrink-0">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>
                    <strong>Pro tip:</strong> Click <em>&quot;Compare&quot;</em> on any studio card to add it to your comparison tray — select 2 to 4 studios to compare side-by-side.
                  </span>
                  {compareIds.length > 0 && (
                    <span className="compare-hint-count ms-2">
                      {compareIds.length}/4 selected
                    </span>
                  )}
                </div>
              )}

              {/* Results */}
              {viewMode === 'companies' && loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-accent mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-muted">Loading design studios...</p>
                </div>
              ) : viewMode === 'companies' && error ? (
                <div className="alert alert-danger text-center py-4" role="alert">
                  <h4 className="alert-heading text-serif fw-bold mb-2">Unavailable</h4>
                  <p className="mb-0">{error}</p>
                </div>
              ) : hasResults ? (
                <div className="row g-4">
                  {viewMode === 'companies'
                    ? filteredCompanies.map((company) => (
                        <div key={company.id} className="col-12 col-md-6 col-xl-4 d-flex">
                          <CompanyCard
                            company={company}
                            onToggleCompare={toggleCompare}
                            isSelected={isInCompare(company.id)}
                            isCompareDisabled={!canAddMore}
                          />
                        </div>
                      ))
                    : filteredDesigners.map((designer) => (
                        <div key={designer.id} className="col-12 col-md-6 col-xl-4 d-flex">
                          <DesignerCard designer={designer} />
                        </div>
                      ))
                  }
                </div>
              ) : (
                /* Zero State */
                <div className="companies-zero-state text-center py-5">
                  <div className="zero-state-icon mb-4">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                      <circle cx="11" cy="11" r="7" stroke="var(--color-accent)" strokeWidth="1.5"/>
                      <path d="M20 20l-4-4" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M8 11h6M11 8v6" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="h4 text-serif fw-bold text-main mb-2">No studios found</h3>
                  <p className="text-muted mb-4" style={{ fontSize: '0.95rem' }}>
                    Try adjusting your filters or search terms to discover our partner studios.
                  </p>
                  <button type="button" className="btn btn-luxury" onClick={handleReset}>
                    Clear All Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Floating Compare Drawer ──────────────────────────────────────────── */}
      <CompareDrawer
        compareIds={compareIds}
        onRemove={removeFromCompare}
        onClear={clearCompare}
        companies={companies}
      />
    </div>
  );
}

Companies.propTypes = {
  defaultView: PropTypes.string
};

export default Companies;
