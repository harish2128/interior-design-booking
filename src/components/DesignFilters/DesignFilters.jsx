import PropTypes from 'prop-types';
import './DesignFilters.css';

function DesignFilters({
  categories,
  selectedCategory,
  onSelectCategory,
  categoryCounts = {},
  styles = [],
  selectedStyle = 'All',
  onSelectStyle,
  sortBy = 'featured',
  onSortChange,
  viewMode = 'grid',
  onViewModeChange,
  searchQuery,
  onSearchChange,
  onClearFilters,
  totalResults
}) {
  return (
    <div className="design-filters-container mb-5">
      {/* Top Filter Controls: Category Pills */}
      <div className="category-scroll-container mb-3 pb-1">
        <div className="category-pills-wrapper d-flex flex-wrap gap-2" role="tablist" aria-label="Design Categories">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            const count = categoryCounts[cat];
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`btn-filter-pill ${isActive ? 'active' : ''}`}
                onClick={() => onSelectCategory(cat)}
              >
                <span>{cat}</span>
                {typeof count === 'number' && (
                  <span className={`pill-count-badge ms-2 ${isActive ? 'badge-active' : ''}`}>
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Secondary Controls: Search, Style Selector, Sorting & View Toggle */}
      <div className="row g-3 align-items-center justify-content-between pt-2 border-top filter-controls-row">
        {/* Search Input Box */}
        <div className="col-12 col-md-5 col-lg-4">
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
                placeholder="Search by space, style, or designer..."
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

        {/* Style & Sorting Selectors */}
        <div className="col-12 col-md-7 col-lg-8">
          <div className="d-flex flex-wrap align-items-center justify-content-start justify-content-md-end gap-2">
            {/* Style Filter Dropdown (Optional) */}
            {styles.length > 0 && onSelectStyle && (
              <div className="d-flex align-items-center filter-select-wrap">
                <label htmlFor="style-filter-select" className="fs-8 text-muted me-2 text-uppercase fw-semibold d-none d-sm-inline">
                  Style:
                </label>
                <select
                  id="style-filter-select"
                  className="form-select filter-luxury-select"
                  value={selectedStyle}
                  onChange={(e) => onSelectStyle(e.target.value)}
                  aria-label="Filter by architectural style"
                >
                  <option value="All">All Styles</option>
                  {styles.map((style) => (
                    <option key={style} value={style}>
                      {style}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Sort Filter Dropdown */}
            {onSortChange && (
              <div className="d-flex align-items-center filter-select-wrap">
                <label htmlFor="sort-filter-select" className="fs-8 text-muted me-2 text-uppercase fw-semibold d-none d-sm-inline">
                  Sort:
                </label>
                <select
                  id="sort-filter-select"
                  className="form-select filter-luxury-select"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value)}
                  aria-label="Sort designs list"
                >
                  <option value="featured">Featured Collection</option>
                  <option value="name-asc">Title: A to Z</option>
                  <option value="size-desc">Room Size: Largest</option>
                  <option value="size-asc">Room Size: Smallest</option>
                </select>
              </div>
            )}

            {/* View Mode Toggle (Grid vs Showcase) */}
            {onViewModeChange && (
              <div className="view-mode-toggle btn-group ms-md-1" role="group" aria-label="View Mode">
                <button
                  type="button"
                  className={`btn btn-view-mode ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => onViewModeChange('grid')}
                  title="3-Column Standard Grid View"
                  aria-label="Grid View"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7"></rect>
                    <rect x="14" y="3" width="7" height="7"></rect>
                    <rect x="14" y="14" width="7" height="7"></rect>
                    <rect x="3" y="14" width="7" height="7"></rect>
                  </svg>
                </button>
                <button
                  type="button"
                  className={`btn btn-view-mode ${viewMode === 'showcase' ? 'active' : ''}`}
                  onClick={() => onViewModeChange('showcase')}
                  title="2-Column Large Showcase View"
                  aria-label="Showcase View"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="8"></rect>
                    <rect x="3" y="13" width="18" height="8"></rect>
                  </svg>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Filter Info / Active Filter indicators */}
      {(selectedCategory !== 'All' || selectedStyle !== 'All' || searchQuery.trim() !== '') && (
        <div className="active-filters-bar mt-3 pt-3 border-top d-flex flex-wrap align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center flex-wrap gap-2 fs-7 text-muted">
            <span className="fw-medium">Filtering by:</span>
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
            {selectedStyle !== 'All' && onSelectStyle && (
              <span className="badge bg-luxury-tag">
                Style: <strong>{selectedStyle}</strong>
                <button 
                  type="button" 
                  className="btn-tag-remove" 
                  onClick={() => onSelectStyle('All')}
                  aria-label="Remove style filter"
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
  categoryCounts: PropTypes.object,
  styles: PropTypes.arrayOf(PropTypes.string),
  selectedStyle: PropTypes.string,
  onSelectStyle: PropTypes.func,
  sortBy: PropTypes.string,
  onSortChange: PropTypes.func,
  viewMode: PropTypes.string,
  onViewModeChange: PropTypes.func,
  searchQuery: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onClearFilters: PropTypes.func.isRequired,
  totalResults: PropTypes.number.isRequired
};

export default DesignFilters;
