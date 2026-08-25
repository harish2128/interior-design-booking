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
    <div className={`card-luxury company-card h-100 ${isSelected ? 'company-card--selected' : ''}`}>
      {/* Cover Image */}
      <div className="company-cover-area position-relative overflow-hidden">
        <img
          src={coverImage}
          alt={`${name} interior preview`}
          className="company-cover-img"
          loading="lazy"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
        <div className="company-cover-overlay" />

        {/* Verified badge */}
        {verified && (
          <span className="company-verified-badge position-absolute top-0 end-0 m-3">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Verified
          </span>
        )}

        {/* Compare checkbox */}
        <button
          type="button"
          className={`company-compare-btn position-absolute bottom-0 start-0 m-3 ${isSelected ? 'active' : ''} ${isCompareDisabled && !isSelected ? 'disabled-compare' : ''}`}
          onClick={() => onToggleCompare?.(id)}
          disabled={isCompareDisabled && !isSelected}
          title={isSelected ? 'Remove from Compare' : 'Add to Compare'}
        >
          <span className="compare-check">
            {isSelected ? (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            )}
          </span>
          {isSelected ? 'Added' : 'Compare'}
        </button>

        {/* Monogram */}
        <div className="company-emblem-sm position-absolute top-0 start-0 m-3">
          <div className="emblem-circle">{getMonogram(name)}</div>
        </div>
      </div>

      {/* Card Body */}
      <div className="card-body company-body d-flex flex-column">
        {/* Name & Rating */}
        <div className="d-flex justify-content-between align-items-start mb-1">
          <h3 className="card-title text-serif h6 fw-bold text-main mb-0" style={{ lineHeight: 1.3 }}>{name}</h3>
          <div className="company-rating d-flex align-items-center flex-shrink-0 ms-2">
            <span className="star-symbol text-accent me-1">&#9733;</span>
            <span className="rating-text fw-bold">{rating.toFixed(0)}</span>
            <span className="rating-reviews text-muted ms-1">({reviewsCount})</span>
          </div>
        </div>

        {/* Tagline */}
        <p className="company-tagline text-muted mb-3">{tagline}</p>

        {/* Specialty Tags */}
        <div className="d-flex flex-wrap gap-1 mb-3">
          <span className="company-style-tag">{specialty}</span>
          {styles.slice(0, 2).map((s) => (
            <span key={s} className="company-style-tag company-style-tag--secondary">{s}</span>
          ))}
        </div>

        {/* Stats Row */}
        <div className="company-stats-row d-flex gap-3 mb-3 py-2 border-top border-bottom">
          <div className="text-center flex-grow-1">
            <span className="d-block stat-label">Projects</span>
            <span className="stat-value fw-bold text-main">{completedProjects}+</span>
          </div>
          <div className="text-center flex-grow-1">
            <span className="d-block stat-label">Timeline</span>
            <span className="stat-value fw-bold text-main">{turnaround}</span>
          </div>
          <div className="text-center flex-grow-1">
            <span className="d-block stat-label">City</span>
            <span className="stat-value fw-bold text-main" style={{ fontSize: '0.75rem' }}>{city.split(',')[0]}</span>
          </div>
        </div>

        {/* Pricing & Lead Designer */}
        <div className="d-flex align-items-center justify-content-between mb-4">
          <div>
            <span className="d-block stat-label">Starting From</span>
            <span className="pricing-value fs-5 fw-bold text-main">{startingPrice}</span>
          </div>
          <div className="text-end">
            <span className="d-block stat-label">Lead Designer</span>
            <span className="lead-designer-name fw-semibold">{leadDesigner}</span>
          </div>
        </div>

        {/* CTA */}
        <Link to={`/companies/${id}`} className="btn btn-luxury w-100 btn-view-profile mt-auto">
          View Studio Profile
          <svg className="ms-2" width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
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
