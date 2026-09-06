import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { allDesignersList } from '../../data/companiesData';
import { getCompanies } from '../../services/api';
import { useCompare } from '../../hooks/useCompare';
import CompanyCard from '../../components/CompanyCard/CompanyCard';
import DesignerCard from '../../components/DesignerCard/DesignerCard';
import CompanyFilters from '../../components/CompanyFilters/CompanyFilters';
import CompareDrawer from '../../components/CompareDrawer/CompareDrawer';
import companiesHeroBg from '../../assets/hero_interior.png';
import designersHeroBg from '../../assets/service_office.png';
import companiesCtaBg from '../../assets/inspire_living.png';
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
  const navigate = useNavigate();
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState(defaultView); // 'companies' | 'designers'
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Synchronize viewMode whenever defaultView prop or route changes
  useEffect(() => {
    if (defaultView) {
      setViewMode(defaultView);
    }
  }, [defaultView]);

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

  const handleSwitchView = (mode) => {
    setViewMode(mode);
    navigate(`/${mode}`);
  };

  // ── Apply company filters ──────────────────────────────────────────────────
  const filteredCompanies = useMemo(() => {
    let list = [...companies];

    // Search: name, tagline, description, city, specialties
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          c.city.toLowerCase().includes(q) ||
          c.specialties.some((s) => s.toLowerCase().includes(q))
      );
    }

    // Specialty
    if (filters.specialty !== 'All Specialties') {
      list = list.filter((c) => c.specialties.includes(filters.specialty));
    }

    // Price Tier
    if (filters.priceTier !== 'All Price Tiers') {
      list = list.filter((c) => c.priceTier === filters.priceTier);
    }

    // Min Rating
    if (filters.minRating !== 'Any Rating') {
      const min = parseFloat(filters.minRating);
      list = list.filter((c) => c.rating >= min);
    }

    // City
    if (filters.city !== 'All Cities') {
      list = list.filter((c) => c.city.toLowerCase() === filters.city.toLowerCase());
    }

    // Sort
    switch (filters.sort) {
      case 'rating-desc':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'rating-asc':
        list.sort((a, b) => a.rating - b.rating);
        break;
      case 'reviews-desc':
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case 'projects-desc':
        list.sort((a, b) => b.completedProjects - a.completedProjects);
        break;
      case 'experience-desc':
        list.sort((a, b) => b.yearsExperience - a.yearsExperience);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    return list;
  }, [companies, filters]);

  // ── Apply designer filters ─────────────────────────────────────────────────
  const filteredDesigners = useMemo(() => {
    let list = [...allDesignersList];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase().trim();
      list = list.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.role.toLowerCase().includes(q) ||
          d.bio.toLowerCase().includes(q) ||
          d.companyName.toLowerCase().includes(q) ||
          d.specialties.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (filters.specialty !== 'All Specialties') {
      list = list.filter((d) => d.specialties.includes(filters.specialty));
    }

    if (filters.minRating !== 'Any Rating') {
      const min = parseFloat(filters.minRating);
      list = list.filter((d) => d.rating >= min);
    }

    switch (filters.sort) {
      case 'rating-desc':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'experience-desc':
        list.sort((a, b) => b.yearsExperience - a.yearsExperience);
        break;
      case 'projects-desc':
        list.sort((a, b) => b.projectsCount - a.projectsCount);
        break;
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        list.sort((a, b) => b.rating - a.rating);
        break;
    }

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

  const activeHeroBg = viewMode === 'companies' ? companiesHeroBg : designersHeroBg;

  return (
    <div className="companies-page">
      {/* ── Hero Header with Crystal-Clear Luxury Interior Background ──────────────── */}
      <section className="companies-hero position-relative overflow-hidden border-bottom">
        <div className="companies-hero-bg-wrap">
          <img
            src={activeHeroBg}
            alt={viewMode === 'companies' ? 'Interior Design Studio Architecture' : 'Architectural Design Studio Workspace'}
            className="companies-hero-bg-img"
          />
          <div className="companies-hero-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="row justify-content-center">
            <div className="col-12 col-xl-11">
              <div className="companies-hero-glass-card">
                {/* Breadcrumb */}
                <nav aria-label="breadcrumb" className="mb-4">
                  <ol className="breadcrumb mb-0 fs-7">
                    <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
                    <li className="breadcrumb-item"><Link to="/designs" className="text-white-50">Designs</Link></li>
                    <li className="breadcrumb-item active text-gold fw-medium" aria-current="page">
                      {viewMode === 'companies' ? 'Design Studios' : 'Lead Designers'}
                    </li>
                  </ol>
                </nav>

                {/* Flow Steps */}
                <div className="journey-steps mb-4">
                  <div className="journey-step journey-step--done">
                    <span className="step-num">✓</span>
                    <span className="step-name text-white-50">Browse Designs</span>
                  </div>
                  <div className="journey-connector journey-connector--done" />
                  <div className="journey-step journey-step--done">
                    <span className="step-num">✓</span>
                    <span className="step-name text-white-50">Design Details</span>
                  </div>
                  <div className="journey-connector journey-connector--done" />
                  <div className="journey-step journey-step--current">
                    <span className="step-num">3</span>
                    <span className="step-name text-white fw-bold">Studios & Designers</span>
                  </div>
                  <div className="journey-connector" />
                  <div className="journey-step">
                    <span className="step-num">4</span>
                    <span className="step-name text-white-50">Company Profile</span>
                  </div>
                  <div className="journey-connector" />
                  <div className="journey-step">
                    <span className="step-num">5</span>
                    <span className="step-name text-white-50">Compare</span>
                  </div>
                  <div className="journey-connector" />
                  <div className="journey-step">
                    <span className="step-num">6</span>
                    <span className="step-name text-white-50">Book</span>
                  </div>
                </div>

                {/* Title and stats row */}
                <div className="row align-items-end g-4">
                  <div className="col-lg-8">
                    <span className="companies-eyebrow-badge d-inline-block mb-2">
                      — STEP 3 OF 6: PARTNER SELECTION —
                    </span>
                    <h1 className="display-5 text-serif fw-bold text-white mb-3 companies-hero-heading">
                      {viewMode === 'companies' ? (
                        <>Award-Winning <span className="text-accent-gold">Design Studios</span></>
                      ) : (
                        <>Master <span className="text-accent-gold">Lead Designers</span></>
                      )}
                    </h1>
                    <p className="lead companies-hero-lead mb-0">
                      {viewMode === 'companies'
                        ? 'Discover and compare Tamil Nadu\'s finest interior design firms. Select up to 4 studios to compare side-by-side before booking your consultation.'
                        : 'Browse our curated roster of master designers. Each specialist brings a unique architectural voice and years of elite residential experience.'}
                    </p>
                  </div>

                  {/* Partner Stats */}
                  <div className="col-lg-4">
                    <div className="companies-stats-glass d-flex gap-3 justify-content-lg-end flex-wrap">
                      <div className="stat-glass-pill text-center">
                        <span className="d-block stat-glass-num">{companies.length}+</span>
                        <span className="stat-glass-label">Verified Studios</span>
                      </div>
                      <div className="stat-glass-pill text-center">
                        <span className="d-block stat-glass-num">{allDesignersList.length}+</span>
                        <span className="stat-glass-label">Lead Designers</span>
                      </div>
                      <div className="stat-glass-pill text-center">
                        <span className="d-block stat-glass-num">900+</span>
                        <span className="stat-glass-label">Projects Done</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Switcher Tabs */}
                <div className="view-switcher mt-4 pt-4 d-flex align-items-center gap-3 flex-wrap">
                  <button
                    type="button"
                    id="btn-view-companies"
                    className={`view-tab ${viewMode === 'companies' ? 'view-tab--active' : ''}`}
                    onClick={() => handleSwitchView('companies')}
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
                    onClick={() => handleSwitchView('designers')}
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
            </div>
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
              id="btn-toggle-filters"
              className="btn btn-outline-dark w-100 d-flex align-items-center justify-content-center gap-2"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {filtersOpen ? 'Hide Filters' : 'Filter & Sort Studios'}
            </button>
          </div>

          <div className="row g-4">
            {/* ── Sidebar Filters ────────────────────────────────────────────── */}
            <aside className={`col-lg-3 ${filtersOpen ? 'd-block' : 'd-none d-lg-block'}`}>
              <CompanyFilters
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleReset}
                totalResults={displayList.length}
                viewMode={viewMode}
              />
            </aside>

            {/* ── Results Area ───────────────────────────────────────────────── */}
            <div className="col-lg-9">
              {/* Active filters bar */}
              {activeChips.length > 0 && (
                <div className="active-filters-bar mb-4 p-3 bg-light rounded d-flex align-items-center justify-content-between flex-wrap gap-2">
                  <div className="d-flex align-items-center gap-2 flex-wrap">
                    <span className="fs-7 text-muted fw-semibold">Active filters:</span>
                    {activeChips.map((chip) => (
                      <span key={chip.key} className="filter-chip badge bg-white text-dark border d-inline-flex align-items-center gap-1 px-2 py-1">
                        {chip.label}
                        <button
                          type="button"
                          className="btn-close btn-close-xs ms-1"
                          aria-label="Remove filter"
                          onClick={() => handleFilterChange(chip.key, DEFAULT_FILTERS[chip.key])}
                        />
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-link btn-sm text-accent p-0 text-decoration-none"
                    onClick={handleReset}
                  >
                    Clear all
                  </button>
                </div>
              )}

              {/* Error state */}
              {error && (
                <div className="alert alert-danger mb-4" role="alert">
                  <strong>Error:</strong> {error}
                </div>
              )}

              {/* Loading skeleton */}
              {loading && (
                <div className="row g-4">
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <div key={n} className="col-md-6">
                      <div className="card h-100 placeholder-glow border-0 shadow-sm rounded-lg overflow-hidden">
                        <div className="placeholder" style={{ height: '220px' }}></div>
                        <div className="card-body p-4">
                          <div className="placeholder col-8 mb-2"></div>
                          <div className="placeholder col-5 mb-3"></div>
                          <div className="placeholder col-12 mb-1"></div>
                          <div className="placeholder col-9"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Companies Grid */}
              {!loading && viewMode === 'companies' && hasResults && (
                <div className="row g-4">
                  {filteredCompanies.map((company) => (
                    <div key={company.id} className="col-md-6">
                      <CompanyCard
                        company={company}
                        isInCompare={isInCompare(company.id)}
                        onToggleCompare={toggleCompare}
                        canCompare={canAddMore || isInCompare(company.id)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Designers Grid */}
              {!loading && viewMode === 'designers' && hasResults && (
                <div className="row g-4">
                  {filteredDesigners.map((designer) => (
                    <div key={designer.id} className="col-md-6">
                      <DesignerCard designer={designer} />
                    </div>
                  ))}
                </div>
              )}

              {/* No results */}
              {!loading && !hasResults && (
                <div className="text-center py-5">
                  <div className="empty-state-icon mb-3">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                      <circle cx="11" cy="11" r="8" stroke="var(--color-accent)" strokeWidth="1.5"/>
                      <path d="M20 20l-4-4" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
                      <path d="M8 11h6M11 8v6" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="h4 text-serif fw-bold text-main mb-2">No studios found</h3>
                  <p className="text-muted mb-4">Try adjusting your filters or search terms.</p>
                  <button type="button" className="btn btn-outline-dark" onClick={handleReset}>Clear all filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Bottom Luxury CTA with Clear Background Image ─────────── */}
      <section className="companies-cta-section position-relative overflow-hidden text-center text-white">
        <div className="companies-cta-bg-wrap">
          <img src={companiesCtaBg} alt="Interior Design Studio Consultation" className="companies-cta-bg-img" />
          <div className="companies-cta-bg-overlay"></div>
        </div>
        <div className="container position-relative z-2 py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <span className="text-uppercase text-gold letter-spacing-widest fs-7 fw-bold d-block mb-3">
                — ELEVATE YOUR RESIDENCE —
              </span>
              <h2 className="display-5 text-serif fw-bold text-white mb-3">
                Need Help Choosing the Right Studio?
              </h2>
              <p className="lead text-white-50 mb-4" style={{ maxWidth: '640px', margin: '0 auto' }}>
                Schedule a complimentary 30-minute design discovery session with our senior architectural curators in Chennai, Coimbatore, or Madurai.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="btn btn-luxury-gold px-4 py-3">
                  BOOK FREE CONSULTATION
                </Link>
                <Link to="/materials" className="btn btn-luxury-outline px-4 py-3">
                  EXPLORE MATERIALS
                </Link>
              </div>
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
