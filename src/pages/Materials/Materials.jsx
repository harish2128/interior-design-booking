import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/materials';
import { getMaterials } from '../../services/api';
import { useMaterialPreferences } from '../../hooks/useMaterialPreferences';
import MaterialPreferenceSummary from '../../components/MaterialPreferenceSummary/MaterialPreferenceSummary';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import './Materials.css';

function Materials() {
  const { preferences, removeMaterial, clearAll } = useMaterialPreferences();
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getMaterials()
      .then((data) => {
        if (isMounted) {
          setMaterials(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  const woodCount = materials.filter(m => m.category === 'wood').length;
  const glassCount = materials.filter(m => m.category === 'glass').length;
  const paintCount = materials.filter(m => m.category === 'paint').length;

  const categoryList = [
    {
      ...CATEGORIES.wood,
      count: loading ? CATEGORIES.wood.count : woodCount,
      accent: '#8B6914',
      bg: 'rgba(139, 105, 20, 0.06)',
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L12 22M5 7l7-5 7 5M5 17l7 5 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      ...CATEGORIES.glass,
      count: loading ? CATEGORIES.glass.count : glassCount,
      accent: '#1A6B8A',
      bg: 'rgba(26, 107, 138, 0.06)',
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M4 8h16M4 14h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      ...CATEGORIES.paint,
      count: loading ? CATEGORIES.paint.count : paintCount,
      accent: '#8A2F1A',
      bg: 'rgba(138, 47, 26, 0.06)',
      icon: (
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
          <path d="M19 11H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-6a2 2 0 00-2-2z" stroke="currentColor" strokeWidth="1.5"/>
          <path d="M12 3v8M8 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <div className="materials-page">
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="materials-hero bg-warm border-bottom">
        <div className="container">
          {/* Breadcrumb */}
          <nav aria-label="breadcrumb" className="mb-5">
            <ol className="breadcrumb mb-0 fs-7">
              <li className="breadcrumb-item"><Link to="/" className="text-muted">Home</Link></li>
              <li className="breadcrumb-item active text-main fw-medium" aria-current="page">Materials</li>
            </ol>
          </nav>

          <div className="row align-items-end g-4">
            <div className="col-lg-8">
              <span className="text-uppercase text-accent letter-spacing-widest fs-7 fw-semibold d-block mb-2">
                Material Selection
              </span>
              <h1 className="display-5 text-serif fw-bold text-main mb-3">
                Choose Materials That Define Your Space
              </h1>
              <p className="lead text-muted mb-0" style={{ fontSize: '1.02rem', maxWidth: '580px' }}>
                Explore wood, glass and paint options, understand their properties, and choose materials that match your style, budget and interior requirements.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="materials-hero-stats d-flex gap-4 justify-content-lg-end">
                <div className="text-center">
                  <span className="d-block stat-big-num">{loading ? 5 : woodCount}</span>
                  <span className="stat-big-label">Wood Types</span>
                </div>
                <div className="text-center">
                  <span className="d-block stat-big-num">{loading ? 5 : glassCount}</span>
                  <span className="stat-big-label">Glass Types</span>
                </div>
                <div className="text-center">
                  <span className="d-block stat-big-num">{loading ? 5 : paintCount}</span>
                  <span className="stat-big-label">Paint Finishes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Three Category Cards ──────────────────────────────── */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle
            label="Material Categories"
            title="Three Pillars of Interior Finishing"
            subtitle="Every interior is built on wood, wrapped in glass, and finished with paint. Select each category to explore options and choose your preferences."
          />

          <div className="row g-4">
            {categoryList.map((cat) => (
              <div key={cat.id} className="col-12 col-md-4">
                <div className="mat-cat-card" style={{ '--cat-accent': cat.accent, '--cat-bg': cat.bg }}>
                  {/* Image */}
                  <div className="mat-cat-image-wrap overflow-hidden">
                    <img
                      src={cat.image}
                      alt={`${cat.label} material category`}
                      className="mat-cat-img"
                      loading="lazy"
                    />
                    <div className="mat-cat-overlay" />
                    <div className="mat-cat-icon-float">
                      {cat.icon}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="mat-cat-body">
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <h2 className="h4 text-serif fw-bold text-main mb-0">{cat.label}</h2>
                      <span className="mat-cat-count">{cat.count} types</span>
                    </div>
                    <p className="mat-cat-desc text-muted mb-4">{cat.description}</p>

                    <Link to={`/materials/${cat.id}`} className="btn btn-luxury w-100">
                      Explore {cat.label} Materials
                      <svg className="ms-2" width="14" height="14" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Preference Summary ─────────────────────────────────── */}
      <section className="section-padding bg-warm border-top">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <MaterialPreferenceSummary
                preferences={preferences}
                onRemove={removeMaterial}
                onClear={clearAll}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Materials;
