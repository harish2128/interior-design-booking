import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { designsData } from '../../data/designs';
import { getDesign } from '../../services/api';
import { useWishlist } from '../../hooks/useWishlist';
import DesignCard from '../../components/DesignCard/DesignCard';
import './DesignDetails.css';

function DesignDetails() {
  const { id } = useParams();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [design, setDesign] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [prevId, setPrevId] = useState(id);

  const [hasImageError, setHasImageError] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  if (id !== prevId) {
    setPrevId(id);
    setLoading(true);
    setError(null);
    setDesign(null);
    setHasImageError(false);
  }

  useEffect(() => {
    let isMounted = true;
    getDesign(id)
      .then((data) => {
        if (isMounted) {
          setDesign(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load design details.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <div className="spinner-border text-accent mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading design showcase...</p>
        </div>
      </div>
    );
  }

  if (error || !design) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-3">
            Design Showcase
          </span>
          <h1 className="h2 text-serif fw-bold text-main mb-3">Design Not Found</h1>
          <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
            {error || 'The interior design concept you are looking for does not exist or has been removed.'}
          </p>
          <Link to="/designs" className="btn btn-luxury">
            Browse All Designs
          </Link>
        </div>
      </div>
    );
  }

  const isSaved = isInWishlist(design.id);

  const handleToggleWishlist = () => {
    toggleWishlist(design.id);
    const msg = isSaved ? 'Removed from Wishlist' : 'Saved to Wishlist!';
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2500);
  };

  const handleImageError = () => {
    setHasImageError(true);
  };

  const displayImg = hasImageError && design.fallbackImage ? design.fallbackImage : design.image;

  // Find related designs (other designs in the same category, or fallback to others)
  const relatedDesigns = designsData
    .filter((d) => Number(d.id) !== Number(design.id))
    .filter((d) => d.category.toLowerCase() === design.category.toLowerCase())
    .slice(0, 3);

  // If less than 2 in same category, grab other designs
  const suggestions = relatedDesigns.length >= 2 
    ? relatedDesigns 
    : designsData.filter((d) => Number(d.id) !== Number(design.id)).slice(0, 3);

  return (
    <div className="design-details-page">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="luxury-toast shadow-medium" role="alert">
          <span className="toast-dot"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Breadcrumb Navigation Bar */}
      <div className="design-breadcrumb-bar bg-warm py-3 border-bottom">
        <div className="container d-flex align-items-center justify-content-between flex-wrap gap-2">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item">
                <Link to="/" className="text-muted">Home</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/designs" className="text-muted">Designs</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to={`/designs?category=${encodeURIComponent(design.category)}`} className="text-muted">
                  {design.category}
                </Link>
              </li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">
                {design.title}
              </li>
            </ol>
          </nav>

          <Link to="/designs" className="btn-back-link d-inline-flex align-items-center fs-7 text-main fw-semibold">
            <svg className="me-2" width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back to Designs
          </Link>
        </div>
      </div>

      {/* Main Details Section */}
      <section className="section-padding bg-white pt-4 pt-lg-5">
        <div className="container">
          <div className="row g-5">
            {/* Left Column: Visual Media & Gallery */}
            <div className="col-lg-7">
              <div className="details-image-wrapper position-relative rounded overflow-hidden shadow-subtle border">
                <img 
                  src={displayImg} 
                  alt={`${design.title} interior photography`} 
                  className="img-fluid w-100 details-main-img"
                  onError={handleImageError}
                />
                
                {/* Category & Style Badges */}
                <div className="position-absolute top-0 start-0 m-3 m-md-4 d-flex gap-2">
                  <span className="badge-luxury-gold">
                    {design.category}
                  </span>
                  <span className="badge-luxury-dark">
                    {design.style}
                  </span>
                </div>

                {/* Floating Wishlist Button */}
                <button
                  type="button"
                  className={`btn-details-wishlist position-absolute top-0 end-0 m-3 m-md-4 ${isSaved ? 'is-active' : ''}`}
                  onClick={handleToggleWishlist}
                  aria-label={isSaved ? "Remove from wishlist" : "Save to wishlist"}
                  title={isSaved ? "Saved in Wishlist" : "Save to Wishlist"}
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" xmlns="http://www.w3.org/2000/svg">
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

              {/* Quick Specs Grid */}
              <div className="row g-3 mt-3">
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Space Area</span>
                    <span className="spec-value text-main fw-bold font-heading">{design.roomSize || '450 sq. ft.'}</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Timeline</span>
                    <span className="spec-value text-main fw-bold font-heading">{design.duration || '4-5 Weeks'}</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Lead Stylist</span>
                    <span className="spec-value text-main fw-bold font-heading">{design.designer || 'Design Team'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Architectural Narrative & Spec */}
            <div className="col-lg-5 d-flex flex-column">
              <div className="details-header mb-4">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold">
                    {design.category} &bull; {design.style}
                  </span>
                </div>
                <h1 className="display-6 text-serif fw-bold text-main mb-3">
                  {design.title}
                </h1>
                <div className="w-15 bg-accent mb-4" style={{ height: '2px', width: '50px' }}></div>
                <p className="lead text-muted description-text mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.75' }}>
                  {design.description}
                </p>
              </div>

              {/* Key Features */}
              <div className="details-section mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Key Architectural Features
                </h3>
                <ul className="list-unstyled features-list mb-0">
                  {design.features.map((feature, idx) => (
                    <li key={idx} className="feature-item d-flex align-items-start mb-2">
                      <span className="feature-bullet text-accent me-2 mt-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.2"/>
                          <circle cx="12" cy="12" r="4" fill="currentColor"/>
                        </svg>
                      </span>
                      <span className="text-main fs-7">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Materials Used */}
              <div className="details-section mb-5">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Materials & Finishes
                </h3>
                <div className="d-flex flex-wrap gap-2">
                  {design.materials.map((mat, idx) => (
                    <span key={idx} className="material-pill fs-7">
                      <span className="mat-dot"></span>
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Call to Actions (CTA) */}
              <div className="details-actions mt-auto pt-4 border-top d-flex flex-column flex-sm-row gap-3">
                <Link 
                  to={`/contact?designId=${design.id}&designCategory=${design.category}`} 
                  className="btn btn-luxury flex-grow-1 text-center py-3 fs-6 d-flex align-items-center justify-content-center shadow-sm"
                >
                  BOOK CONSULTATION
                  <svg className="ms-2" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
                
                <button
                  type="button"
                  className={`btn ${isSaved ? 'btn-luxury-outline text-accent' : 'btn-luxury-outline'} py-3 px-4 d-flex align-items-center justify-content-center`}
                  onClick={handleToggleWishlist}
                >
                  <svg 
                    className="me-2" 
                    viewBox="0 0 24 24" 
                    width="18" 
                    height="18" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                      fill={isSaved ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                  {isSaved ? 'Saved to Wishlist' : 'Save to Wishlist'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Similar & Related Designs Section */}
      <section className="section-padding bg-warm border-top">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4">
            <div>
              <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-1">
                More Inspiration
              </span>
              <h2 className="h3 text-serif fw-bold text-main mb-0">
                Similar {design.category} Spaces
              </h2>
            </div>
            <Link to="/designs" className="btn btn-luxury-outline fs-7 px-3 py-2">
              Explore All Designs &rarr;
            </Link>
          </div>

          <div className="row g-4">
            {suggestions.map((item) => (
              <div key={item.id} className="col-12 col-md-6 col-lg-4 d-flex">
                <DesignCard design={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default DesignDetails;
