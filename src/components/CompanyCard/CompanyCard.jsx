import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import './CompanyCard.css';

function CompanyCard({ company, onToggleCompare, isSelected, isCompareDisabled }) {
  if (!company) return null;
  const { id, name, tagline, city, rating, reviewsCount, completedProjects, startingPrice, specialty, styles, coverImage, verified, leadDesigner, turnaround } = company;

  const getMonogram = (n) => {
    const parts = n.split(' ');
    return parts.length >= 2
      ? (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase()
      : n.substring(0, 2).toUpperCase();
  };

  return (
    <div className={`company-luxury-card h-100 ${isSelected ? 'company-card--selected' : ''}`}>
      {/* Cover Image Header */}
      <div className="company-cover-area position-relative overflow-hidden">
        <img
          src={coverImage}
          alt={`${name} interior preview`}
          className="company-cover-img"
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="company-cover-overlay" />

        {/* Monogram emblem */}
        <div className="company-emblem-badge position-absolute top-0 start-0 m-3">
          <div className="emblem-circle">{getMonogram(name)}</div>
        </div>

        {/* Verified badge */}
        {verified && (
          <span className="company-verified-pill position-absolute top-0 end-0 m-3">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="me-1">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Verified
          </span>
        )}

        {/* Compare button floating over image */}
        <button
          type="button"
          className={`company-compare-btn position-absolute bottom-0 end-0 m-3 ${isSelected ? 'active' : ''} ${isCompareDisabled && !isSelected ? 'disabled-compare' : ''}`}
          onClick={() => onToggleCompare?.(id)}
          disabled={isCompareDisabled && !isSelected}
          title={isSelected ? 'Remove from Compare' : 'Add to Compare'}
        >
          <span className="compare-check me-1">
            {isSelected ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            )}
          </span>
          {isSelected ? 'Added' : 'Compare'}
        </button>

        {/* City Location Tag */}
        <span className="company-city-tag position-absolute bottom-0 start-0 m-3">
          📍 {city.split(',')[0]}
        </span>
      </div>

      {/* Card Content */}
      <div className="company-card-body d-flex flex-column">
        {/* Name & Rating */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <h3 className="company-card-name text-serif h5 fw-bold mb-0">{name}</h3>
          <div className="company-rating-box">
            <span className="star-symbol">&#9733;</span>
            <span className="rating-score">{rating ? rating.toFixed(1) : '4.8'}</span>
            <span className="rating-count">({reviewsCount || 120})</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="company-card-tagline mb-3">{tagline}</p>

        {/* Style / Specialty Pills */}
        <div className="d-flex flex-wrap gap-1 mb-3">
          <span className="company-style-chip active">{specialty}</span>
          {styles.slice(0, 2).map((s) => (
            <span key={s} className="company-style-chip">{s}</span>
          ))}
        </div>

        {/* Key Metrics Strip */}
        <div className="company-metrics-grid mb-3">
          <div className="metric-box">
            <span className="metric-label">Projects</span>
            <span className="metric-val">{completedProjects}+</span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Timeline</span>
            <span className="metric-val">{turnaround}</span>
          </div>
          <div className="metric-box">
            <span className="metric-label">Designer</span>
            <span className="metric-val text-truncate">{leadDesigner.split(' ')[0]}</span>
          </div>
        </div>

        {/* Price & Action Button */}
        <div className="company-card-bottom mt-auto pt-3 d-flex align-items-center justify-content-between">
          <div>
            <span className="price-label d-block">Starting From</span>
            <span className="price-number">{startingPrice}</span>
          </div>

          <Link to={`/companies/${id}`} className="btn-studio-profile">
            <span>View Profile</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}

CompanyCard.propTypes = {
  company: PropTypes.object.isRequired,
  onToggleCompare: PropTypes.func.isRequired,
  isSelected: PropTypes.bool,
  isCompareDisabled: PropTypes.bool
};

CompanyCard.defaultProps = {
  isSelected: false,
  isCompareDisabled: false
};

export default CompanyCard;

