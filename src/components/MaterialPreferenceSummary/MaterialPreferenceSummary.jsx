import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { getMaterialById } from '../../data/materials';
import './MaterialPreferenceSummary.css';

function MaterialPreferenceSummary({ preferences, onRemove, onClear }) {
  const { wood, glass, paint } = preferences;

  const woodMat = wood.length > 0 ? getMaterialById(wood[0]) : null;
  const glassMat = glass.length > 0 ? getMaterialById(glass[0]) : null;
  const paintMat = paint.length > 0 ? getMaterialById(paint[0]) : null;

  const hasAny = woodMat || glassMat || paintMat;

  const CategoryRow = ({ material, categoryId, label, colorHex }) => (
    <div className={`pref-row ${!material ? 'pref-row--empty' : ''}`}>
      <div className="pref-cat-label" style={{ color: colorHex }}>
        <span className="pref-cat-dot" style={{ background: colorHex }} />
        {label}
      </div>
      <div className="pref-mat-info">
        {material ? (
          <>
            <span className="pref-mat-name">{material.name}</span>
            <span className="pref-mat-level text-muted">{material.priceLevel}</span>
          </>
        ) : (
          <span className="pref-empty-text">No selection yet</span>
        )}
      </div>
      {material && (
        <div className="pref-actions">
          <Link to={`/materials/${categoryId}`} className="pref-btn-change">Change</Link>
          <button
            type="button"
            className="pref-btn-remove"
            onClick={() => onRemove(material.id, categoryId)}
            aria-label={`Remove ${material.name} from preferences`}
          >
            Remove
          </button>
        </div>
      )}
      {!material && (
        <Link to={`/materials/${categoryId}`} className="pref-btn-select">Select →</Link>
      )}
    </div>
  );

  return (
    <div className="mat-pref-summary">
      <div className="d-flex align-items-center justify-content-between mb-4">
        <div>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-1">
            Your Choices
          </span>
          <h2 className="h5 text-serif fw-bold text-main mb-0">Material Preferences</h2>
        </div>
        {hasAny && (
          <button type="button" className="pref-clear-all" onClick={onClear}>
            Clear All
          </button>
        )}
      </div>

      <div className="pref-rows">
        <CategoryRow material={woodMat} categoryId="wood" label="Wood" colorHex="#8B6914" />
        <CategoryRow material={glassMat} categoryId="glass" label="Glass" colorHex="#1A6B8A" />
        <CategoryRow material={paintMat} categoryId="paint" label="Paint" colorHex="#8A2F1A" />
      </div>

      {!hasAny && (
        <p className="pref-empty-state text-muted text-center mt-3">
          Browse materials above and click <strong>Select</strong> to save your preferences. Your selections are remembered across page refreshes.
        </p>
      )}

      {hasAny && (
        <Link to="/contact" className="btn btn-luxury w-100 mt-4" style={{ fontSize: '0.85rem' }}>
          Use These Preferences in Booking →
        </Link>
      )}
    </div>
  );
}

MaterialPreferenceSummary.propTypes = {
  preferences: PropTypes.shape({
    wood: PropTypes.array,
    glass: PropTypes.array,
    paint: PropTypes.array
  }).isRequired,
  onRemove: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired
};

export default MaterialPreferenceSummary;
