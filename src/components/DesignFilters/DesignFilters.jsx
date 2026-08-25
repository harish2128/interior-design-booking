import PropTypes from 'prop-types';
import './DesignFilters.css';

function DesignFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onClearFilters,
  totalResults
}) {
  return (
    <div className="design-filters-container mb-5">
      <div className="row g-3 align-items-center justify-content-between">
        {/* Category Pills (Left / Top) */}
        <div className="col-lg-7 col-md-12">
          <div className="category-pills-wrapper d-flex flex-wrap gap-2" role="tablist" aria-label="Design Categories">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`btn-filter-pill ${isActive ? 'active' : ''}`}
                  onClick={() => onSelectCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Search Input and Status (Right) */}
        <div className="col-lg-5 col-md-12">
          <div className="search-filter-box position-relative">
            <div className="input-group search-input-group">
              <span className="input-group-text search-icon-addon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path 
                    d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M21 21L16.65 16.65" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <input
                type="text"
                className="form-control search-input"
                placeholder="Search designs..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search designs by title, category, or style"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="btn btn-clear-search"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search text"
                  title="Clear search"
                >
                  &times;
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filter Info / Active Filter indicators */}
      {(selectedCategory !== 'All' || searchQuery.trim() !== '') && (
        <div className="active-filters-bar mt-3 pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center flex-wrap gap-2 fs-7 text-muted">
            <span>Filtering by:</span>
            {selectedCategory !== 'All' && (
              <span className="badge bg-luxury-tag">
                Category: <strong>{selectedCategory}</strong>
                <button 
                  type="button" 
                  className="btn-tag-remove" 
                  onClick={() => onSelectCategory('All')}
                  aria-label="Remove category filter"
                >
                  &times;
                </button>
              </span>
            )}
            {searchQuery.trim() !== '' && (
              <span className="badge bg-luxury-tag">
                Keyword: &ldquo;<strong>{searchQuery}</strong>&rdquo;
                <button 
                  type="button" 
                  className="btn-tag-remove" 
                  onClick={() => onSearchChange('')}
                  aria-label="Remove search filter"
                >
                  &times;
                </button>
              </span>
            )}
            <span className="results-count text-muted ms-2">
              ({totalResults} {totalResults === 1 ? 'design' : 'designs'} found)
            </span>
          </div>

          <button
            type="button"
            className="btn btn-sm btn-clear-all text-accent fw-medium"
            onClick={onClearFilters}
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}

DesignFilters.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  selectedCategory: PropTypes.string.isRequired,
  onSelectCategory: PropTypes.func.isRequired,
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  totalResults: PropTypes.number.isRequired
};

export default DesignFilters;
