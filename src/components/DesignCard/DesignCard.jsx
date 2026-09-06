import { useState } from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useWishlist } from '../../hooks/useWishlist';
import './DesignCard.css';

function DesignCard({ design }) {
  const { id, title, category, style, image, fallbackImage, designer, roomSize, duration } = design;
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isSaved = isInWishlist(id);
  const [imgSrc, setImgSrc] = useState(image);
  const [heartAnim, setHeartAnim] = useState(false);

  const handleHeartClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setHeartAnim(true);
    toggleWishlist(id);
    setTimeout(() => setHeartAnim(false), 400);
  };

  const handleImageError = () => {
    if (fallbackImage && imgSrc !== fallbackImage) {
      setImgSrc(fallbackImage);
    }
  };

  return (
    <article className="design-card card-luxury h-100 d-flex flex-column">
      {/* Visual Image Area */}
      <div className="design-card-media position-relative overflow-hidden">
        <Link to={`/designs/${id}`} className="design-image-link d-block" tabIndex="-1">
          <img 
            src={imgSrc} 
            alt={`${title} - ${category} Design`}
            className="design-card-img w-100"
            onError={handleImageError}
            loading="lazy"
          />
        </Link>

        {/* Category Pill Tag */}
        <div className="design-badge-container position-absolute top-0 start-0 m-3">
          <span className="design-category-badge">
            {category}
          </span>
        </div>

        {/* Room Size Pill on Bottom Right of Image */}
        {roomSize && (
          <div className="design-size-badge-wrap position-absolute bottom-0 start-0 m-3">
            <span className="design-size-badge">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <line x1="9" y1="3" x2="9" y2="21"/>
              </svg>
              {roomSize}
            </span>
          </div>
        )}

        {/* Wishlist Heart Action Button */}
        <button
          type="button"
          className={`design-wishlist-btn position-absolute top-0 end-0 m-3 ${isSaved ? 'is-active' : ''} ${heartAnim ? 'heart-bounce' : ''}`}
          onClick={handleHeartClick}
          aria-label={isSaved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`}
          title={isSaved ? "Saved to Wishlist" : "Save to Wishlist"}
        >
          <svg 
            className="heart-icon" 
            viewBox="0 0 24 24" 
            width="20" 
            height="20" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path 
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
              fill={isSaved ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Content Area */}
      <div className="design-card-body p-4 d-flex flex-column flex-grow-1">
        {/* Style Sub-tag and Saved Indicator */}
        <div className="d-flex align-items-center justify-content-between mb-2">
          <span className="design-style-label text-uppercase text-muted fs-7 letter-spacing-wide">
            {style}
          </span>
          {isSaved && (
            <span className="saved-indicator fs-8 text-accent fw-semibold">
              <span className="saved-dot"></span> Saved
            </span>
          )}
        </div>

        {/* Design Title */}
        <h3 className="design-card-title text-serif h5 fw-bold text-main mb-2">
          <Link to={`/designs/${id}`} className="title-link">
            {title}
          </Link>
        </h3>

        {/* Designer / Meta Info */}
        {(designer || duration) && (
          <div className="design-meta-sub d-flex align-items-center gap-2 mb-3 text-muted fs-8">
            {designer && (
              <span className="designer-name d-inline-flex align-items-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="me-1">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
                {designer}
              </span>
            )}
            {designer && duration && <span className="meta-divider">&bull;</span>}
            {duration && <span>{duration} Build</span>}
          </div>
        )}

        {/* Card Footer Actions */}
        <div className="design-card-footer mt-auto pt-3 border-top d-flex align-items-center justify-content-between">
          <Link 
            to={`/designs/${id}`} 
            className="design-view-link d-inline-flex align-items-center text-main fw-medium text-serif"
          >
            <span>View Design</span>
            <svg 
              className="view-arrow ms-2" 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                d="M5 12H19M19 12L12 5M19 12L12 19" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <span className="design-action-hint text-muted fs-8">
            Explore Space
          </span>
        </div>
      </div>
    </article>
  );
}

DesignCard.propTypes = {
  design: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    style: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    fallbackImage: PropTypes.string,
    designer: PropTypes.string,
    roomSize: PropTypes.string,
    duration: PropTypes.string
  }).isRequired
};

export default DesignCard;
