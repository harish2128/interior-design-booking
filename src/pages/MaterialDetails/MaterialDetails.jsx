import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../data/materials';
import { getMaterial } from '../../services/api';
import { useMaterialPreferences } from '../../hooks/useMaterialPreferences';
import './MaterialDetails.css';

function MaterialDetails() {
  const { category, id } = useParams();
  const navigate = useNavigate();

  const [material, setMaterial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [prevId, setPrevId] = useState(id);

  const { isSelected, selectMaterial, removeMaterial } = useMaterialPreferences();
  const [imgError, setImgError] = useState(false);

  if (id !== prevId) {
    setPrevId(id);
    setLoading(true);
    setError(null);
    setMaterial(null);
    setImgError(false);
  }

  useEffect(() => {
    let isMounted = true;
    getMaterial(id)
      .then((data) => {
        if (isMounted) {
          setMaterial(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load material details.');
          setLoading(false);
        }
      });
    return () => { isMounted = false; };
  }, [id]);

  if (loading) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <div className="spinner-border text-accent mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading material details...</p>
        </div>
      </div>
    );
  }

  if (error || !material || material.category !== category) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <h1 className="h2 text-serif fw-bold text-main mb-3">Material Not Found</h1>
          <p className="text-muted mb-4">
            {error || "The material you're looking for doesn't exist in this category."}
          </p>
          <Link to="/materials" className="btn btn-luxury">Back to Materials</Link>
        </div>
      </div>
    );
  }

  const catData = CATEGORIES[category];
  const selected = isSelected(material.id);

  const handleSelect = () => {
    if (selected) removeMaterial(material.id, category);
    else selectMaterial(material.id, category);
  };

  const catAccents = {
    wood: '#8B6914',
    glass: '#1A6B8A',
    paint: '#8A2F1A'
  };
  const accent = catAccents[category] || '#b58a55';

  return (
    <div className="mat-details-page">
      {/* Breadcrumb */}
      <div className="mat-details-breadcrumb-bar bg-warm py-3 border-bottom">
        <div className="container d-flex align-items-center justify-content-between flex-wrap gap-2">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/materials" className="text-muted">Materials</Link></li>
              <li className="breadcrumb-item">
                <Link to={`/materials/${category}`} className="text-muted">{catData?.label}</Link>
              </li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">{material.name}</li>
            </ol>
          </nav>
          <button
            type="button"
            className="btn-back-link d-inline-flex align-items-center fs-7 text-main fw-semibold"
            onClick={() => navigate(-1)}
          >
            <svg className="me-2" width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        </div>
      </div>

      {/* Main */}
      <section className="section-padding bg-white pt-4 pt-lg-5">
        <div className="container">
          <div className="row g-5">
            {/* Image */}
            <div className="col-lg-6">
              <div className="mat-details-img-wrap rounded overflow-hidden border position-relative">
                <img
                  src={imgError ? 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=800&q=80' : material.image}
                  alt={`${material.name} — ${category} material`}
                  className="mat-details-main-img img-fluid w-100"
                  onError={() => setImgError(true)}
                />
                <span
                  className="mat-details-cat-badge position-absolute top-0 start-0 m-3"
                  style={{ background: accent }}
                >
                  {catData?.label}
                </span>
                {selected && (
                  <span className="mat-details-selected-badge position-absolute top-0 end-0 m-3">
                    ✓ Selected
                  </span>
                )}
              </div>

              {/* Spec Pills */}
              <div className="row g-3 mt-3">
                <div className="col-4">
                  <div className="mat-spec-card text-center p-3 rounded">
                    <span className="d-block mat-spec-label">Price</span>
                    <span className="mat-spec-value fw-bold">{material.priceLevel}</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="mat-spec-card text-center p-3 rounded">
                    <span className="d-block mat-spec-label">Durability</span>
                    <span className="mat-spec-value fw-bold">{material.durability}</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="mat-spec-card text-center p-3 rounded">
                    <span className="d-block mat-spec-label">Maintenance</span>
                    <span className="mat-spec-value fw-bold">{material.maintenance}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="col-lg-6 d-flex flex-column">
              <div className="mat-details-header mb-4">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span
                    className="text-uppercase letter-spacing-widest fs-7 fw-semibold"
                    style={{ color: accent }}
                  >
                    {catData?.label}
                  </span>
                </div>
                <h1 className="display-6 text-serif fw-bold text-main mb-3">{material.name}</h1>
                <div className="mb-4" style={{ width: '50px', height: '2px', background: accent }} />
                <p className="lead text-muted" style={{ fontSize: '1rem', lineHeight: 1.75 }}>
                  {material.description}
                </p>
              </div>

              {/* Finishes */}
              <div className="mat-section mb-4">
                <h2 className="mat-section-title">Available Finishes</h2>
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>{material.finish}</p>
              </div>

              {/* Best For */}
              <div className="mat-section mb-4">
                <h2 className="mat-section-title">Best Applications</h2>
                <div className="d-flex flex-wrap gap-2">
                  {material.bestFor.map((b) => (
                    <span key={b} className="mat-app-tag">{b}</span>
                  ))}
                </div>
              </div>

              {/* Rooms */}
              {material.rooms && (
                <div className="mat-section mb-4">
                  <h2 className="mat-section-title">Recommended Rooms</h2>
                  <div className="d-flex flex-wrap gap-2">
                    {material.rooms.map((r) => (
                      <span key={r} className="mat-room-tag">{r}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Features */}
              <div className="mat-section mb-5">
                <h2 className="mat-section-title">Key Features</h2>
                <div className="d-flex flex-wrap gap-2">
                  {material.features.map((f) => (
                    <span key={f} className="mat-feature-tag">{f}</span>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="mat-details-actions mt-auto pt-4 border-top d-flex gap-3 flex-wrap">
                <button
                  type="button"
                  className={`btn flex-grow-1 py-3 ${selected ? 'btn-luxury-outline text-accent' : 'btn-luxury'}`}
                  onClick={handleSelect}
                >
                  {selected ? (
                    <>✓ Selected — Click to Deselect</>
                  ) : (
                    <>
                      SELECT THIS MATERIAL
                      <svg className="ms-2" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </>
                  )}
                </button>
                <Link to={`/materials/${category}`} className="btn btn-luxury-outline py-3 px-4">
                  Back to {catData?.label}
                </Link>
              </div>
            </div>
          </div>

          {/* Advantages & Limitations */}
          <div className="row g-4 mt-3">
            <div className="col-md-6">
              <div className="mat-pro-con-card mat-pro-con-card--pro">
                <h2 className="mat-pro-con-title">
                  <span className="mat-pro-con-icon">✓</span>
                  Advantages
                </h2>
                <ul className="mat-pro-con-list">
                  {material.advantages.map((a, i) => (
                    <li key={i}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-md-6">
              <div className="mat-pro-con-card mat-pro-con-card--con">
                <h2 className="mat-pro-con-title">
                  <span className="mat-pro-con-icon">✗</span>
                  Limitations
                </h2>
                <ul className="mat-pro-con-list">
                  {material.limitations.map((l, i) => (
                    <li key={i}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MaterialDetails;
