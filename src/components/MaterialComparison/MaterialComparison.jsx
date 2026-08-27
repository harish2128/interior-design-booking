import PropTypes from 'prop-types';
import { getMaterialById } from '../../data/materials';
import './MaterialComparison.css';

const COMPARE_FIELDS = [
  { key: 'priceLevel', label: 'Price Level' },
  { key: 'durability', label: 'Durability' },
  { key: 'maintenance', label: 'Maintenance' },
  { key: 'finish', label: 'Available Finishes' },
];

function MaterialComparison({ compareIds, onRemove, onClear, category, materials: propMaterials = [] }) {
  if (compareIds.length === 0) return null;

  const materials = propMaterials.length > 0
    ? compareIds.map((id) => propMaterials.find((m) => m.id === id)).filter(Boolean)
    : compareIds.map((id) => getMaterialById(id)).filter(Boolean);
  const canCompare = materials.length >= 2;

  return (
    <div className="mat-comparison">
      {/* Header */}
      <div className="mat-comparison-header d-flex align-items-center justify-content-between flex-wrap gap-2 mb-4">
        <div>
          <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-1">
            Side-by-Side
          </span>
          <h2 className="h4 text-serif fw-bold text-main mb-0">Compare {category.charAt(0).toUpperCase() + category.slice(1)} Materials</h2>
        </div>
        <div className="d-flex align-items-center gap-3">
          <span className="mat-compare-count">{materials.length}/3 selected</span>
          <button type="button" className="btn-compare-clear-mat" onClick={onClear}>
            Clear All
          </button>
        </div>
      </div>

      {!canCompare && (
        <div className="mat-compare-hint mb-4">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" className="me-2">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Select at least 2 {category} materials to compare them side by side.
        </div>
      )}

      {canCompare && (
        <div className="mat-compare-table-wrap">
          <table className="mat-compare-table w-100">
            <thead>
              <tr>
                <th className="mat-compare-th mat-compare-th--label">Property</th>
                {materials.map((m) => (
                  <th key={m.id} className="mat-compare-th mat-compare-th--material">
                    <div className="mat-compare-material-head">
                      <img
                        src={m.image}
                        alt={m.name}
                        className="mat-compare-thumb"
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                      <span className="mat-compare-mat-name">{m.name}</span>
                      <button
                        type="button"
                        className="mat-compare-remove"
                        onClick={() => onRemove(m.id)}
                        aria-label={`Remove ${m.name} from comparison`}
                      >×</button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_FIELDS.map(({ key, label }) => (
                <tr key={key} className="mat-compare-row">
                  <td className="mat-compare-td mat-compare-td--label">{label}</td>
                  {materials.map((m) => (
                    <td key={m.id} className="mat-compare-td">
                      <span className={`mat-compare-val ${key === 'priceLevel' || key === 'durability' ? 'mat-level-chip' : ''}`}>
                        {m[key]}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}

              {/* Best For */}
              <tr className="mat-compare-row">
                <td className="mat-compare-td mat-compare-td--label">Best For</td>
                {materials.map((m) => (
                  <td key={m.id} className="mat-compare-td">
                    <ul className="mat-compare-list">
                      {m.bestFor.slice(0, 3).map((b) => <li key={b}>{b}</li>)}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Advantages */}
              <tr className="mat-compare-row">
                <td className="mat-compare-td mat-compare-td--label">Advantages</td>
                {materials.map((m) => (
                  <td key={m.id} className="mat-compare-td">
                    <ul className="mat-compare-list mat-compare-list--pro">
                      {m.advantages.slice(0, 3).map((a) => <li key={a}>{a}</li>)}
                    </ul>
                  </td>
                ))}
              </tr>

              {/* Limitations */}
              <tr className="mat-compare-row">
                <td className="mat-compare-td mat-compare-td--label">Limitations</td>
                {materials.map((m) => (
                  <td key={m.id} className="mat-compare-td">
                    <ul className="mat-compare-list mat-compare-list--con">
                      {m.limitations.slice(0, 3).map((l) => <li key={l}>{l}</li>)}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

MaterialComparison.propTypes = {
  compareIds: PropTypes.arrayOf(PropTypes.string).isRequired,
  onRemove: PropTypes.func.isRequired,
  onClear: PropTypes.func.isRequired,
  category: PropTypes.string.isRequired,
  materials: PropTypes.arrayOf(PropTypes.object)
};

export default MaterialComparison;
