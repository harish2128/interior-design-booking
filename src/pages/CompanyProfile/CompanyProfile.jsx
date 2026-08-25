import { useParams, Link, useNavigate } from 'react-router-dom';
import { companiesList } from '../../data/companiesData';
import './CompanyProfile.css';

function CompanyProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const company = companiesList.find((c) => c.id === id);

  if (!company) {
    return (
      <div className="bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-3">
            Studio Profile
          </span>
          <h1 className="h2 text-serif fw-bold text-main mb-3">Studio Not Found</h1>
          <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
            The design studio you are looking for does not exist or has been removed.
          </p>
          <Link to="/companies" className="btn btn-luxury">
            Browse All Studios
          </Link>
        </div>
      </div>
    );
  }

  const {
    name,
    tagline,
    city,
    founded,
    rating,
    reviewsCount,
    completedProjects,
    startingPrice,
    priceTier,
    specialty,
    styles,
    coverImage,
    verified,
    awards,
    leadDesigner,
    turnaround,
    features,
    description
  } = company;

  return (
    <div className="company-profile-page">
      {/* Breadcrumb Bar */}
      <div className="profile-breadcrumb-bar bg-warm py-3 border-bottom">
        <div className="container d-flex align-items-center justify-content-between flex-wrap gap-2">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
              <li className="breadcrumb-item"><Link to="/companies" className="text-muted">Studios</Link></li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">{name}</li>
            </ol>
          </nav>
          <button
            type="button"
            className="btn-back-link d-inline-flex align-items-center fs-7 text-main fw-semibold border-0 bg-transparent"
            onClick={() => navigate(-1)}
          >
            <svg className="me-2" width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <section className="section-padding bg-white pt-4 pt-lg-5">
        <div className="container">
          <div className="row g-5">
            {/* Left Column: Image and Badges */}
            <div className="col-lg-6">
              <div className="profile-image-wrap rounded overflow-hidden position-relative border shadow-sm">
                <img
                  src={coverImage}
                  alt={`${name} design preview`}
                  className="img-fluid w-100 profile-main-img"
                />
                {verified && (
                  <span className="profile-verified-badge position-absolute top-0 end-0 m-3 m-md-4">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="me-1">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Verified Studio
                  </span>
                )}
              </div>

              {/* Specs Cards */}
              <div className="row g-3 mt-3">
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Founded</span>
                    <span className="spec-value text-main fw-bold font-heading">{founded}</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Completed</span>
                    <span className="spec-value text-main fw-bold font-heading">{completedProjects}+</span>
                  </div>
                </div>
                <div className="col-4">
                  <div className="spec-card p-3 rounded text-center">
                    <span className="spec-label text-uppercase text-muted fs-8 d-block mb-1">Timeline</span>
                    <span className="spec-value text-main fw-bold font-heading" style={{ fontSize: '0.85rem' }}>{turnaround}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative and Services */}
            <div className="col-lg-6 d-flex flex-column">
              <div className="profile-header mb-4">
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold">
                    {specialty}
                  </span>
                  <div className="profile-rating d-flex align-items-center">
                    <span className="text-accent me-1">&#9733;</span>
                    <span className="fw-bold text-main">{rating.toFixed(1)}</span>
                    <span className="text-muted ms-1 fs-7">({reviewsCount} reviews)</span>
                  </div>
                </div>
                <h1 className="display-6 text-serif fw-bold text-main mb-3">{name}</h1>
                <p className="text-muted lead fs-6 mb-4">{tagline}</p>
                <div className="w-15 bg-accent mb-4" style={{ height: '2px', width: '50px' }} />
                <p className="text-muted mb-4" style={{ fontSize: '0.98rem', lineHeight: '1.75' }}>
                  {description}
                </p>
              </div>

              {/* Details and Features */}
              <div className="profile-section mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Features & Services
                </h3>
                <ul className="list-unstyled features-list mb-0">
                  {features.map((feature, idx) => (
                    <li key={idx} className="feature-item d-flex align-items-start mb-2">
                      <span className="feature-bullet text-accent me-2 mt-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.2"/>
                          <circle cx="12" cy="12" r="4" fill="currentColor"/>
                        </svg>
                      </span>
                      <span className="text-main fs-7">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Styles */}
              <div className="profile-section mb-4">
                <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                  Signature Styles
                </h3>
                <div className="d-flex flex-wrap gap-2">
                  {styles.map((s) => (
                    <span key={s} className="material-pill fs-7">
                      <span className="mat-dot" style={{ background: 'var(--color-accent)' }}></span>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              {/* Awards */}
              {awards && awards.length > 0 && (
                <div className="profile-section mb-4">
                  <h3 className="h6 text-uppercase letter-spacing-widest text-main fw-bold mb-3 border-bottom pb-2">
                    Awards & Honors
                  </h3>
                  <ul className="list-unstyled mb-0">
                    {awards.map((award, idx) => (
                      <li key={idx} className="fs-7 text-muted mb-1">
                        🏆 {award}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pricing & Lead Designer */}
              <div className="d-flex align-items-center justify-content-between p-3 bg-warm rounded border mb-4">
                <div>
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Consultation Cost</span>
                  <span className="pricing-value fs-5 fw-bold text-main">{startingPrice}</span>
                  <span className="text-muted fs-8 ms-1">({priceTier})</span>
                </div>
                <div className="text-end">
                  <span className="d-block text-muted fs-8 text-uppercase fw-semibold">Lead Designer</span>
                  <span className="lead-designer-name fw-bold text-main">{leadDesigner}</span>
                  <span className="d-block text-muted fs-8">{city}</span>
                </div>
              </div>

              {/* Book Action */}
              <div className="profile-actions mt-auto pt-4 border-top">
                <Link
                  to={`/contact?companyId=${id}`}
                  className="btn btn-luxury w-100 py-3 fs-6 d-flex align-items-center justify-content-center shadow-sm"
                >
                  BOOK CONSULTATION WITH THIS STUDIO
                  <svg className="ms-2" width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default CompanyProfile;
