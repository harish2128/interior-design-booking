import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import './DesignerCard.css';

function DesignerCard({ designer }) {
  if (!designer) return null;
  const { 
    id, 
    name, 
    studio, 
    companyId, 
    specialization, 
    city, 
    experience, 
    rating = 0, 
    reviewsCount = 0, 
    completedProjects = 0, 
    consultationRate, 
    image, 
    styles = [], 
    bio 
  } = designer;

  const renderStars = (ratingVal) => {
    const floor = Math.floor(ratingVal);
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < floor ? 'star-filled' : 'star-empty'}>
        {i < floor ? '★' : '☆'}
      </span>
    ));
  };

  return (
    <div className="card-luxury designer-card h-100">
      {/* Image Header */}
      <div className="designer-img-container position-relative overflow-hidden">
        <img src={image} className="designer-img" alt={name} loading="lazy" />
        <div className="designer-img-overlay" />

        {/* City badge */}
        <span className="designer-city-badge position-absolute bottom-0 start-0 m-3">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="me-1">
            <path d="M12 21s-8-7.1-8-13a8 8 0 1116 0c0 5.9-8 13-8 13z" stroke="currentColor" strokeWidth="2" fill="none"/>
            <circle cx="12" cy="8" r="2" fill="currentColor"/>
          </svg>
          {city}
        </span>
      </div>

      {/* Body */}
      <div className="card-body designer-body d-flex flex-column">
        {/* Rating Stars */}
        <div className="designer-rating-badge mb-2 d-flex align-items-center">
          <div className="stars-wrapper me-2">{renderStars(rating)}</div>
          <span className="rating-val fw-bold">{rating.toFixed(1)}</span>
          <span className="rating-reviews text-muted ms-1">({reviewsCount})</span>
        </div>

        <h3 className="card-title text-serif h5 fw-bold text-main mb-1">{name}</h3>
        <p className="designer-spec text-accent fw-medium mb-2" style={{ fontSize: '0.82rem' }}>{specialization}</p>

        {/* Style Tags */}
        <div className="d-flex flex-wrap gap-1 mb-3">
          {styles.slice(0, 3).map((s) => (
            <span key={s} className="designer-style-tag">{s}</span>
          ))}
        </div>

        {/* Bio */}
        <p className="designer-bio text-muted mb-3">{bio}</p>

        {/* Stats */}
        <div className="designer-stats d-flex justify-content-center py-2 mb-3 border-top border-bottom">
          <div className="text-center px-3">
            <span className="d-block stat-label">Experience</span>
            <span className="stat-value fw-bold text-main">{experience} Yrs</span>
          </div>
          <div className="text-center px-3 border-start">
            <span className="d-block stat-label">Projects</span>
            <span className="stat-value fw-bold text-main">{completedProjects}+</span>
          </div>
          <div className="text-center px-3 border-start">
            <span className="d-block stat-label">Rate</span>
            <span className="stat-value fw-bold text-accent">{consultationRate}</span>
          </div>
        </div>

        {/* Studio affiliation */}
        <p className="designer-studio-affil mb-4">
          <span className="text-muted" style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>Studio: </span>
          <Link to={`/companies/${companyId}`} className="designer-studio-link">{studio}</Link>
        </p>

        {/* CTA */}
        <Link to={`/designers/${id}`} className="btn btn-luxury w-100 mt-auto" style={{ fontSize: '0.82rem', padding: '0.65rem 1.2rem' }}>
          View Profile
          <svg className="ms-2" width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </Link>
      </div>
    </div>
  );
}

DesignerCard.propTypes = {
  designer: PropTypes.object.isRequired
};

export default DesignerCard;
