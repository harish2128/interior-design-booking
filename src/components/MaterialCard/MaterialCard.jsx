import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './MaterialCard.css';

// Durability level indicator dots
function LevelIndicator({ value, max = 3, label }) {
  const levels = { 'Standard': 1, 'High': 2, 'Very High': 3, 'Low': 1, 'Medium': 2, 'Budget': 1, 'Mid Range': 2, 'Premium': 3 };
  const filled = levels[value] || 1;
  return (
    <div className="level-indicator">
      <span className="level-label">{label}</span>
      <div className="level-dots" aria-label={`${label}: ${value}`}>
        {Array.from({ length: max }, (_, i) => (
          <span key={i} className={`level-dot ${i < filled ? 'level-dot--filled' : ''}`} />
        ))}
      </div>
      <span className="level-value">{value}</span>
    </div>
  );
}

function MaterialCard({ material, onSelect, isSelected, onToggleCompare, isInCompare, compareDisabled }) {
  const { id, name, category, image, description, priceLevel, durability, bestFor } = material;

  const categoryColors = {
    wood: { badge: '#8B6914', bg: 'rgba(139, 105, 20, 0.08)' },
    glass: { badge: '#1A6B8A', bg: 'rgba(26, 107, 138, 0.08)' },
    paint: { badge: '#8A2F1A', bg: 'rgba(138, 47, 26, 0.08)' },
  };
  const clr = categoryColors[category] || categoryColors.wood;

  return (
    <article className={`material-card ${isSelected ? 'material-card--selected' : ''}`}>
      {/* Image */}
      <div className="material-card-media position-relative overflow-hidden">
        <Link to={`/materials/${category}/${id}`} className="d-block" tabIndex="-1">
          <img
            src={image}
            alt={`${name} — ${category} material`}
            className="material-card-img"
            loading="lazy"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80'; }}
          />
        </Link>

        {/* Category badge */}
        <span
          className="material-cat-badge position-absolute top-0 start-0 m-3"
          style={{ background: clr.badge }}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>

        {/* Selected indicator */}
        {isSelected && (
          <span className="material-selected-badge position-absolute top-0 end-0 m-3">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" className="me-1">
              <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Selected
          </span>
        )}
      </div>

      {/* Body */}
      <div className="material-card-body">
        <h3 className="material-card-name text-serif fw-bold text-main mb-2">
          <Link to={`/materials/${category}/${id}`} className="material-name-link">{name}</Link>
        </h3>

        <p className="material-card-desc text-muted mb-3">{description.substring(0, 110)}…</p>

        {/* Indicators */}
        <div className="material-indicators mb-3" style={{ background: clr.bg }}>
          <LevelIndicator label="Price" value={priceLevel} />
          <LevelIndicator label="Durability" value={durability} />
        </div>

        {/* Best For */}
        <div className="material-best-for mb-4">
          <span className="best-for-label">Best for:</span>
          <div className="best-for-tags">
            {bestFor.slice(0, 3).map((b) => (
              <span key={b} className="best-for-tag">{b}</span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="material-card-actions">
          <Link to={`/materials/${category}/${id}`} className="btn-material-view">
            View Details
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="ms-1">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>

          <div className="material-card-right-actions">
            {/* Compare toggle */}
            <button
              type="button"
              className={`btn-mat-compare ${isInCompare ? 'active' : ''} ${compareDisabled && !isInCompare ? 'disabled' : ''}`}
              onClick={() => onToggleCompare && onToggleCompare(id)}
              disabled={compareDisabled && !isInCompare}
              title={isInCompare ? 'Remove from compare' : 'Add to compare'}
              aria-label={isInCompare ? `Remove ${name} from comparison` : `Add ${name} to comparison`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                {isInCompare
                  ? <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  : <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                }
              </svg>
            </button>

            {/* Select toggle */}
            <button
              type="button"
              className={`btn-mat-select ${isSelected ? 'selected' : ''}`}
              onClick={() => onSelect && onSelect(id, category)}
              aria-label={isSelected ? `Deselect ${name}` : `Select ${name}`}
            >
              {isSelected ? 'Selected ✓' : 'Select'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

LevelIndicator.propTypes = {
  value: PropTypes.string.isRequired,
  max: PropTypes.number,
  label: PropTypes.string.isRequired
};

MaterialCard.propTypes = {
  material: PropTypes.object.isRequired,
  onSelect: PropTypes.func,
  isSelected: PropTypes.bool,
  onToggleCompare: PropTypes.func,
  isInCompare: PropTypes.bool,
  compareDisabled: PropTypes.bool
};

MaterialCard.defaultProps = {
  isSelected: false,
  isInCompare: false,
  compareDisabled: false
};

export default MaterialCard;
