import PropTypes from 'prop-types';
import { PRICE_LEVELS, DURABILITY_LEVELS, ROOM_OPTIONS } from '../../data/materials';
import './MaterialFilters.css';

function MaterialFilters({ search, onSearchChange, filters, onFilterChange, onReset, count, category }) {
  const categoryLabel = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'Material';

  return (
    <aside className="material-filters">
      {/* Header */}
      <div className="mf-header d-flex justify-content-between align-items-center mb-4">
        <h2 className="mf-title mb-0">Filter</h2>
        <button type="button" className="mf-reset-btn" onClick={onReset}>
          Reset
        </button>
      </div>

      {/* Count */}
      <div className="mf-results-count mb-4">
        <span className="mf-count-num">{count}</span>
        <span className="mf-count-label">{categoryLabel} options</span>
      </div>

      {/* Search */}
      <div className="mf-group mb-4">
        <label className="mf-group-label" htmlFor="mat-search">Search</label>
        <div className="mf-search-wrap">
          <svg className="mf-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2"/>
            <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            id="mat-search"
            type="text"
            className="mf-input"
            placeholder={`Search ${categoryLabel.toLowerCase()}s…`}
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search && (
            <button type="button" className="mf-search-clear" onClick={() => onSearchChange('')} aria-label="Clear search">×</button>
          )}
        </div>
      </div>

      <div className="mf-divider" />

      {/* Price Level */}
      <div className="mf-group mb-4">
        <label className="mf-group-label">Price Level</label>
        <div className="mf-pills">
          {PRICE_LEVELS.map((p) => (
            <button
              key={p}
              type="button"
              className={`mf-pill ${filters.price === p ? 'mf-pill--active' : ''}`}
              onClick={() => onFilterChange('price', p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="mf-divider" />

      {/* Durability */}
      <div className="mf-group mb-4">
        <label className="mf-group-label">Durability</label>
        <div className="mf-pills">
          {DURABILITY_LEVELS.map((d) => (
            <button
              key={d}
              type="button"
              className={`mf-pill ${filters.durability === d ? 'mf-pill--active' : ''}`}
              onClick={() => onFilterChange('durability', d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="mf-divider" />

      {/* Room */}
      <div className="mf-group mb-2">
        <label className="mf-group-label" htmlFor="mat-room">Room / Usage</label>
        <select
          id="mat-room"
          className="mf-select"
          value={filters.room}
          onChange={(e) => onFilterChange('room', e.target.value)}
        >
          {ROOM_OPTIONS.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>
    </aside>
  );
}

MaterialFilters.propTypes = {
  search: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  filters: PropTypes.object.isRequired,
  onFilterChange: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  count: PropTypes.number.isRequired,
  category: PropTypes.string
};

export default MaterialFilters;
