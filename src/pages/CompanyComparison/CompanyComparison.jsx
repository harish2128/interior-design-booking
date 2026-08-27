import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getCompanies } from '../../services/api';
import { useCompare } from '../../hooks/useCompare';
import './CompanyComparison.css';

const COMPARE_FIELDS = [
  { key: 'city', label: 'Location' },
  { key: 'startingPrice', label: 'Starting Price' },
  { key: 'rating', label: 'Rating & Reviews' },
  { key: 'specialty', label: 'Specialty Focus' },
  { key: 'leadDesigner', label: 'Lead Designer' },
  { key: 'turnaround', label: 'Turnaround Timeline' },
  { key: 'styles', label: 'Aesthetic Styles' },
  { key: 'features', label: 'Signature Features' }
];

function CompanyComparison() {
  const [searchParams] = useSearchParams();
  const { compareIds, removeFromCompare, clearCompare } = useCompare();

  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    getCompanies()
      .then((data) => {
        if (isMounted) {
          setCompanies(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (isMounted) {
          setError(err.message || 'Failed to load comparison data.');
          setLoading(false);
        }
      });
    return () => {
      isMounted = false;
    };
  }, []);

  // Get active list from URL query parameters first, fallback to compare context if query is empty
  const urlIds = searchParams.get('ids')?.split(',').filter(Boolean) || [];
  const activeCompareIds = urlIds.length > 0 ? urlIds : compareIds;

  if (loading) {
    return (
      <div className="compare-page bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <div className="spinner-border text-accent mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted">Loading comparison details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="compare-page bg-warm d-flex align-items-center justify-content-center py-5" style={{ minHeight: '60vh' }}>
        <div className="text-center container py-5" style={{ maxWidth: '540px' }}>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-3">
            Compare Studios
          </span>
          <h1 className="h2 text-serif fw-bold text-main mb-3">Unavailable</h1>
          <p className="text-muted mb-4 lead" style={{ fontSize: '1rem' }}>
            {error}
          </p>
          <Link to="/companies" className="btn btn-luxury">
            Browse Design Studios
          </Link>
        </div>
      </div>
    );
  }

  const selectedCompanies = activeCompareIds
    .map((cid) => companies.find((c) => c.id === cid))
    .filter(Boolean);

  const hasEnoughStudios = selectedCompanies.length >= 1;

  const handleRemove = (id) => {
    removeFromCompare(id);
    // Dynamic update of search params is nice but not strictly needed if we link back or rely on context
  };

  if (!hasEnoughStudios) {
    return (
      <div className="container compare-page">
        <div className="compare-empty-state">
          <div className="compare-empty-icon-wrap">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className="h3 text-serif fw-bold text-main mb-3">No Studios to Compare</h2>
          <p className="text-muted mb-4">
            Select 2 to 4 interior design studios from the directory to review their pricing, reviews, and features side by side.
          </p>
          <Link to="/companies" className="btn btn-luxury px-4 py-2">
            Browse Design Studios
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="compare-page bg-warm">
      <div className="container">
        {/* Title and Back link */}
        <div className="compare-title-section d-flex align-items-center justify-content-between flex-wrap gap-3">
          <div>
            <Link to="/companies" className="btn-back-to-studios mb-2">
              &larr; Back to Design Studios
            </Link>
            <h1 className="display-6 text-serif fw-bold text-main mb-0">Compare Design Studios</h1>
          </div>
          {selectedCompanies.length > 0 && (
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              onClick={clearCompare}
              style={{ borderRadius: '4px' }}
            >
              Clear Comparison
            </button>
          )}
        </div>

        {/* Table layout */}
        <div className="compare-card-container">
          <div className="compare-table-wrapper">
            <table className="compare-table">
              <thead>
                <tr>
                  <th className="compare-th compare-th--property">Property</th>
                  {selectedCompanies.map((company) => (
                    <th key={company.id} className="compare-th compare-th--studio">
                      <div className="compare-studio-header">
                        <button
                          type="button"
                          className="btn-remove-compare-column"
                          onClick={() => handleRemove(company.id)}
                          title={`Remove ${company.name} from comparison`}
                        >
                          &times;
                        </button>
                        <div className="compare-studio-img-wrap">
                          <img
                            src={company.coverImage}
                            alt={company.name}
                            className="compare-studio-img"
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        </div>
                        <Link to={`/companies/${company.id}`} className="compare-studio-title text-serif">
                          {company.name}
                        </Link>
                        <span className="text-muted small tagline-sm">{company.tagline}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_FIELDS.map(({ key, label }) => (
                  <tr key={key} className="compare-row">
                    <td className="compare-td compare-td--property">{label}</td>
                    {selectedCompanies.map((company) => (
                      <td key={company.id} className="compare-td">
                        {key === 'city' && (
                          <span className="fw-semibold text-main">{company.city}, Tamil Nadu</span>
                        )}
                        
                        {key === 'startingPrice' && (
                          <span className="fw-bold text-accent text-serif">{company.startingPrice}</span>
                        )}

                        {key === 'rating' && (
                          <div className="compare-rating">
                            <span className="compare-star-icon">&#9733;</span>
                            <span>{company.rating}</span>
                            <span className="compare-reviews-count">({company.reviewsCount} reviews)</span>
                          </div>
                        )}

                        {key === 'specialty' && (
                          <span className="badge-specialty">{company.specialty}</span>
                        )}

                        {key === 'leadDesigner' && (
                          <span className="text-main fw-medium">{company.leadDesigner}</span>
                        )}

                        {key === 'turnaround' && (
                          <span>{company.turnaround}</span>
                        )}

                        {key === 'styles' && (
                          <div className="compare-styles-wrap">
                            {company.styles.map((style) => (
                              <span key={style} className="compare-style-tag">{style}</span>
                            ))}
                          </div>
                        )}

                        {key === 'features' && (
                          <ul className="compare-feature-list text-muted">
                            {company.features.map((feature, index) => (
                              <li key={index}>{feature}</li>
                            ))}
                          </ul>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}

                {/* Bottom Row: Actions */}
                <tr className="compare-row">
                  <td className="compare-td compare-td--property">Action</td>
                  {selectedCompanies.map((company) => (
                    <td key={company.id} className="compare-td">
                      <Link
                        to={`/contact?companyId=${company.id}`}
                        className="btn btn-luxury w-100 py-3 font-semibold text-uppercase text-center d-block"
                        style={{ fontSize: '0.8rem', letterSpacing: '0.05em' }}
                      >
                        Book Consultation
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyComparison;
