import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { companiesList } from '../../data/companiesData';
import './CompareDrawer.css';

function CompareDrawer({ compareIds, onRemove, onClear, companies = [] }) {
  const navigate = useNavigate();

  if (compareIds.length === 0) return null;

  const activeCompanies = companies.length > 0 ? companies : companiesList;
  const selectedCompanies = compareIds.map((cid) => activeCompanies.find((c) => c.id === cid)).filter(Boolean);
  const canCompare = compareIds.length >= 2;
  const slots = Array.from({ length: 4 }, (_, i) => selectedCompanies[i] || null);

  const handleCompare = () => {
    if (!canCompare) return;
    navigate(`/compare?ids=${compareIds.join(',')}`);
  };

  return (
    <div className="compare-drawer" role="region" aria-label="Compare Selection">
      <div className="compare-drawer-inner container d-flex align-items-center justify-content-between gap-3 flex-wrap">
        {/* Left: Label + Slots */}
        <div className="d-flex align-items-center gap-3 flex-wrap">
          <div className="compare-drawer-label">
            <span className="compare-drawer-count">{compareIds.length}/4</span>
            <span className="compare-drawer-text">Selected to Compare</span>
          </div>

          <div className="compare-slots d-flex gap-2">
            {slots.map((company, idx) => (
              <div
                key={idx}
                className={`compare-slot ${company ? 'compare-slot--filled' : 'compare-slot--empty'}`}
              >
                {company ? (
                  <>
                    <img
                      src={company.coverImage}
                      alt={company.name}
                      className="compare-slot-img"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                    <div className="compare-slot-overlay" />
                    <span className="compare-slot-name">{company.name.split(' ')[0]}</span>
                    <button
                      type="button"
                      className="compare-slot-remove"
                      onClick={() => onRemove(company.id)}
                      aria-label={`Remove ${company.name}`}
                    >
                      ×
                    </button>
                  </>
                ) : (
                  <span className="compare-slot-placeholder">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Actions */}
        <div className="d-flex align-items-center gap-3">
          {!canCompare && (
            <span className="compare-hint">Select at least 2 studios</span>
          )}
          <button type="button" className="btn-compare-clear" onClick={onClear}>
            Clear All
          </button>
          <button
            type="button"
            className={`btn btn-luxury btn-compare-now ${!canCompare ? 'btn-compare-now--disabled' : ''}`}
            onClick={handleCompare}
            disabled={!canCompare}
          >
            Compare Studios
            <svg className="ms-2" width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

CompareDrawer.propTypes = {
  compareIds: PropTypes.arrayOf(PropTypes.string).isRequired,
  onRemove: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  companies: PropTypes.arrayOf(PropTypes.object)
};

export default CompareDrawer;
