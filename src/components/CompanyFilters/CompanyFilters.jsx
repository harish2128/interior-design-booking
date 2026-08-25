import PropTypes from 'prop-types';
import { SPECIALTY_OPTIONS, PRICE_TIER_OPTIONS, CITY_OPTIONS, SORT_OPTIONS } from '../../data/companiesData';
import './CompanyFilters.css';

function CompanyFilters({ filters, onFilterChange, onReset, resultsCount, viewMode }) {
  const minRatingOptions = ['Any Rating', '4.5+', '4.8+', '5.0'];

  return (
    <aside className="company-filters">
      {/* Header */}
      <div className="filters-header d-flex justify-content-between align-items-center mb-4">
        <h2 className="filters-title mb-0">Filter</h2>
        <button type="button" className="btn-reset-filters" onClick={onReset}>
          Reset All
        </button>
      </div>

      {/* Results Count */}
      <div className="filter-results-count mb-4">
        <span className="count-num">{resultsCount}</span>
        <span className="count-label">{viewMode === 'companies' ? 'studios' : 'designers'} found</span>
      </div>

      {/* Sort By */}
      <div className="filter-group mb-4">
        <label className="filter-group-label">Sort By</label>
        <select
          id="sort-select"
          className="filter-select"
          value={filters.sort}
          onChange={(e) => onFilterChange('sort', e.target.value)}
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      <div className="filter-divider" />

      {/* Search */}
      <div className="filter-group mb-4">
        <label className="filter-group-label" htmlFor="company-search">Search</label>
        <div className="filter-search-wrapper">
          <svg className="filter-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            id="company-search"
            type="text"
            className="filter-input"
            placeholder={viewMode === 'companies' ? 'Studio name, city...' : 'Designer name, style...'}
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
          {filters.search && (
            <button
              type="button"
              className="filter-search-clear"
              onClick={() => onFilterChange('search', '')}
              aria-label="Clear search"
            >×</button>
          )}
        </div>
      </div>

      <div className="filter-divider" />

      {/* Specialty */}
      <div className="filter-group mb-4">
        <label className="filter-group-label">Specialty</label>
        <div className="filter-pill-group">
          {SPECIALTY_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`filter-pill ${filters.specialty === opt ? 'filter-pill--active' : ''}`}
              onClick={() => onFilterChange('specialty', opt)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-divider" />

      {/* Price Tier (companies only) */}
      {viewMode === 'companies' && (
        <>
          <div className="filter-group mb-4">
            <label className="filter-group-label">Budget Tier</label>
            <div className="filter-pill-group">
              {PRICE_TIER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`filter-pill ${filters.priceTier === opt ? 'filter-pill--active' : ''}`}
                  onClick={() => onFilterChange('priceTier', opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-divider" />
        </>
      )}

      {/* Rating */}
      <div className="filter-group mb-4">
        <label className="filter-group-label">Minimum Rating</label>
        <div className="filter-pill-group">
          {minRatingOptions.map((opt) => (
            <button
              key={opt}
              type="button"
              className={`filter-pill ${filters.minRating === opt ? 'filter-pill--active' : ''}`}
              onClick={() => onFilterChange('minRating', opt)}
            >
              {opt !== 'Any Rating' && '★ '}{opt}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-divider" />

      {/* City */}
      <div className="filter-group mb-2">
        <label className="filter-group-label">City / Location</label>
        <select
          id="city-select"
          className="filter-select"
          value={filters.city}
          onChange={(e) => onFilterChange('city', e.target.value)}
        >
          {CITY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    </aside>
  );
}

CompanyFilters.propTypes = {
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  resultsCount: PropTypes.number.isRequired,
  viewMode: PropTypes.string.isRequired
};

export default CompanyFilters;
