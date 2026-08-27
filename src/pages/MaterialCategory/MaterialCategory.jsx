import { useState, useEffect, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CATEGORIES } from '../../data/materials';
import { getMaterialsByCategory } from '../../services/api';
import { useMaterialPreferences } from '../../hooks/useMaterialPreferences';
import MaterialCard from '../../components/MaterialCard/MaterialCard';
import MaterialFilters from '../../components/MaterialFilters/MaterialFilters';
import MaterialComparison from '../../components/MaterialComparison/MaterialComparison';
import MaterialPreferenceSummary from '../../components/MaterialPreferenceSummary/MaterialPreferenceSummary';
import './MaterialCategory.css';

const DEFAULT_FILTERS = { price: 'All', durability: 'All', room: 'All' };
const MAX_COMPARE = 3;

const CATEGORY_META = {
  wood: {
    intro: 'Wood is the most versatile and timeless material in interior design. From structural furniture and kitchen cabinetry to decorative flooring and wall paneling, the right wood choice sets the tone for your entire interior. Explore the spectrum from budget-friendly engineered boards to heirloom-quality solid hardwoods.',
    accent: '#8B6914',
    bg: 'rgba(139, 105, 20, 0.05)'
  },
  glass: {
    intro: 'Glass introduces light, openness, and architectural sophistication to interior spaces. Modern glass processing — tempering, laminating, frosting, and tinting — allows designers to achieve both transparency and privacy, strength and elegance, in a single material.',
    accent: '#1A6B8A',
    bg: 'rgba(26, 107, 138, 0.05)'
  },
  paint: {
    intro: 'Paint is the most impactful and cost-effective way to transform an interior. The right finish affects how light behaves, how colour is perceived, and how surfaces wear over time. From chalky flat mattes to high-performance gloss, understanding each finish type is essential to achieving your intended look.',
    accent: '#8A2F1A',
    bg: 'rgba(138, 47, 26, 0.05)'
  }
};

function MaterialCategory() {
  const { category } = useParams();
  const catData = CATEGORIES[category];
  const catMeta = CATEGORY_META[category];

  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [compareIds, setCompareIds] = useState([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [prevCategory, setPrevCategory] = useState(category);

  const { preferences, isSelected, selectMaterial, removeMaterial, clearAll } = useMaterialPreferences();

  if (category !== prevCategory) {
    setPrevCategory(category);
    setLoading(true);
    setError(null);
    setMaterials([]);
    setCompareIds([]);
    setSearch('');
    setFilters(DEFAULT_FILTERS);
  }

  useEffect(() => {
    let isMounted = true;
    getMaterialsByCategory(category)
      .then((data) => {
        if (isMounted) {
          setMaterials(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load materials.');
          setLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, [category]);

  if (!catData) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
        <div className="text-center py-5">
          <h1 className="h2 text-serif fw-bold text-main mb-3">Category Not Found</h1>
          <Link to="/materials" className="btn btn-luxury">Back to Materials</Link>
        </div>
      </div>
    );
  }

  const handleFilterChange = (key, val) => setFilters((prev) => ({ ...prev, [key]: val }));
  const handleReset = () => { setFilters(DEFAULT_FILTERS); setSearch(''); };

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id);
      if (prev.length >= MAX_COMPARE) return prev;
      return [...prev, id];
    });
  };

  const handleSelect = (id, cat) => {
    if (isSelected(id)) removeMaterial(id, cat);
    else selectMaterial(id, cat);
  };

  const filtered = useMemo(() => {
    let list = [...materials];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (m) =>
          m.name.toLowerCase().includes(q) ||
          m.description.toLowerCase().includes(q) ||
          m.bestFor.some((b) => b.toLowerCase().includes(q)) ||
          m.features.some((f) => f.toLowerCase().includes(q))
      );
    }
    if (filters.price !== 'All') list = list.filter((m) => m.priceLevel === filters.price);
    if (filters.durability !== 'All') list = list.filter((m) => m.durability === filters.durability);
    if (filters.room !== 'All') list = list.filter((m) => m.rooms && m.rooms.includes(filters.room));
    return list;
  }, [materials, search, filters]);

  const compareDisabled = compareIds.length >= MAX_COMPARE;

  return (
    <div className="mat-category-page">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="mat-cat-hero border-bottom" style={{ '--cat-bg': catMeta.bg, '--cat-accent': catMeta.accent }}>
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/materials" className="text-muted">Materials</Link></li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">
                {catData.label}
              </li>
            </ol>
          </nav>

          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="text-uppercase letter-spacing-widest fs-7 fw-semibold d-block mb-2" style={{ color: catMeta.accent }}>
                Material Category
              </span>
              <h1 className="display-5 text-serif fw-bold text-main mb-3">
                {catData.label} Materials
              </h1>
              <p className="lead text-muted mb-0" style={{ fontSize: '0.98rem', lineHeight: 1.75 }}>
                {catMeta.intro}
              </p>
            </div>
            <div className="col-lg-6">
              <div className="mat-cat-hero-img-wrap rounded overflow-hidden">
                <img
                  src={catData.image}
                  alt={`${catData.label} material category`}
                  className="mat-cat-hero-img"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Compare Banner (if active) ─────────────────────────── */}
      {compareIds.length > 0 && (
        <div className="mat-compare-banner py-2 border-bottom">
          <div className="container d-flex align-items-center justify-content-between gap-3 flex-wrap">
            <span className="mat-compare-banner-text">
              <strong>{compareIds.length}/{MAX_COMPARE}</strong> materials selected for comparison
            </span>
            <div className="d-flex gap-2">
              {compareIds.length < 2 && (
                <span className="mat-compare-banner-hint">Select 1 more to compare</span>
              )}
              <button
                type="button"
                className="btn-jump-compare"
                onClick={() => document.getElementById('comparison-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Comparison ↓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Main Content ──────────────────────────────────────── */}
      <section className="mat-category-body section-padding bg-white">
        <div className="container">
          {/* Mobile filter toggle */}
          <div className="d-lg-none mb-4">
            <button
              type="button"
              className="btn-mat-filter-toggle w-100"
              onClick={() => setFiltersOpen(!filtersOpen)}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="me-2">
                <path d="M3 6h18M7 12h10M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              {filtersOpen ? 'Hide Filters' : 'Filter & Search'} — {filtered.length} results
            </button>
          </div>

          <div className="row g-5">
            {/* Filters */}
            <div className={`col-lg-3 ${filtersOpen ? 'd-block' : 'd-none'} d-lg-block`}>
              <MaterialFilters
                search={search}
                onSearchChange={setSearch}
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                count={filtered.length}
                category={category}
              />

              {/* Preference Summary in sidebar */}
              <div className="mt-4">
                <MaterialPreferenceSummary
                  preferences={preferences}
                  onRemove={removeMaterial}
                  onClear={clearAll}
                />
              </div>
            </div>

            {/* Grid */}
            <div className="col-lg-9">
              {/* Compare hint */}
              {compareIds.length === 0 && (
                <div className="mat-compare-tip mb-4">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="me-2 flex-shrink-0">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Click the compare icon on any card to compare up to 3 {category} materials side by side.
                </div>
              )}

              {loading ? (
                <div className="text-center py-5 w-100">
                  <div className="spinner-border text-accent mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-muted">Loading materials...</p>
                </div>
              ) : error ? (
                <div className="alert alert-danger text-center py-4 w-100" role="alert">
                  <h4 className="alert-heading text-serif fw-bold mb-2">Unavailable</h4>
                  <p className="mb-0">{error}</p>
                </div>
              ) : filtered.length > 0 ? (
                <div className="row g-4">
                  {filtered.map((mat) => (
                    <div key={mat.id} className="col-12 col-md-6 col-xl-4 d-flex">
                      <MaterialCard
                        material={mat}
                        onSelect={handleSelect}
                        isSelected={isSelected(mat.id)}
                        onToggleCompare={handleToggleCompare}
                        isInCompare={compareIds.includes(mat.id)}
                        compareDisabled={compareDisabled}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mat-zero-state text-center py-5">
                  <div className="zero-icon mb-4">
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none">
                      <circle cx="11" cy="11" r="7" stroke="var(--color-accent)" strokeWidth="1.5"/>
                      <path d="M20 20l-4-4" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                  <h3 className="h5 text-serif fw-bold text-main mb-2">No materials found</h3>
                  <p className="text-muted mb-4" style={{ fontSize: '0.9rem' }}>Try different search or filter criteria.</p>
                  <button type="button" className="btn btn-luxury" onClick={handleReset}>Clear Filters</button>
                </div>
              )}

              {/* Comparison Section */}
              {compareIds.length > 0 && (
                <div id="comparison-section">
                  <MaterialComparison
                    compareIds={compareIds}
                    onRemove={(id) => setCompareIds((prev) => prev.filter((i) => i !== id))}
                    onClear={() => setCompareIds([])}
                    category={category}
                    materials={materials}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MaterialCategory;
