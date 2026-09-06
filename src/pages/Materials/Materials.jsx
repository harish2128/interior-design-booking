import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/materials';
import { getMaterials } from '../../services/api';
import { useMaterialPreferences } from '../../hooks/useMaterialPreferences';
import MaterialPreferenceSummary from '../../components/MaterialPreferenceSummary/MaterialPreferenceSummary';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import materialsHeroBg from '../../assets/inspire_kitchen.png';
import woodFallbackImg from '../../assets/service_home.png';
import glassFallbackImg from '../../assets/inspire_living.png';
import paintFallbackImg from '../../assets/inspire_bedroom.png';
import materialsCtaBg from '../../assets/hero_interior.png';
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
      bg: 'rgba(139, 105, 20, 0.05)',
      image: woodFallbackImg,
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L12 22M5 7l7-5 7 5M5 17l7 5 7-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      ...CATEGORIES.glass,
      count: loading ? CATEGORIES.glass.count : glassCount,
      accent: '#1A6B8A',
      bg: 'rgba(26, 107, 138, 0.05)',
      image: glassFallbackImg,
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="2" width="16" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
          <path d="M4 8h16M4 14h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      ...CATEGORIES.paint,
      count: loading ? CATEGORIES.paint.count : paintCount,
      accent: '#8A2F1A',
      bg: 'rgba(138, 47, 26, 0.05)',
      image: paintFallbackImg,
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M19 11H5a2 2 0 00-2 2v6a2 2 0 002 2h14a2 2 0 002-2v-6a2 2 0 00-2-2z" stroke="currentColor" strokeWidth="2"/>
          <path d="M12 3v8M8 7l4-4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <div className="materials-page">
      {/* ── 1. Materials Hero with Crystal-Clear Interior Background ─────────── */}
      <section className="materials-hero-section position-relative overflow-hidden border-bottom">
        <div className="materials-hero-bg-wrap">
          <img src={materialsHeroBg} alt="Materials Library Interior Background" className="materials-hero-bg-img" />
          <div className="materials-hero-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="row justify-content-center">
            <div className="col-12 col-xl-11">
              <div className="materials-hero-glass-card">
                {/* Breadcrumb */}
                <nav aria-label="breadcrumb" className="mb-4">
                  <ol className="breadcrumb mb-0 fs-7">
                    <li className="breadcrumb-item"><Link to="/" className="text-white-50">Home</Link></li>
                    <li className="breadcrumb-item active text-gold fw-medium" aria-current="page">Materials Library</li>
                  </ol>
                </nav>

                <div className="row align-items-end g-4">
                  <div className="col-lg-8">
                    <span className="materials-eyebrow-badge d-inline-block mb-2">
                      — MATERIAL INTELLIGENCE & ARCHITECTURAL SPECS —
                    </span>
                    <h1 className="display-5 text-serif fw-bold text-white mb-3 materials-hero-title">
                      Choose Materials That <span className="text-accent-gold">Define Your Space</span>
                    </h1>
                    <p className="lead materials-hero-lead mb-0">
                      Master the characteristics of premium hardwoods, structural glass treatments, and architectural paints. Select finishes engineered for longevity and tropical comfort.
                    </p>
                  </div>

                  <div className="col-lg-4 text-lg-end">
                    <div className="materials-stats-bar d-flex gap-3 justify-content-lg-end flex-wrap">
                      <div className="stat-glass-pill text-center">
                        <span className="stat-glass-num">{loading ? 5 : woodCount}</span>
                        <span className="stat-glass-label">Wood Types</span>
                      </div>
                      <div className="stat-glass-pill text-center">
                        <span className="stat-glass-num">{loading ? 5 : glassCount}</span>
                        <span className="stat-glass-label">Glass Types</span>
                      </div>
                      <div className="stat-glass-pill text-center">
                        <span className="stat-glass-num">{loading ? 5 : paintCount}</span>
                        <span className="stat-glass-label">Paint Finishes</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Browse Links */}
                <div className="materials-quick-pills mt-4 pt-4 d-flex align-items-center gap-3 flex-wrap">
                  <span className="fs-7 text-white-50 fw-semibold">Quick Browse Pillars:</span>
                  <Link to="/materials/wood" className="mat-quick-link">
                    🪵 Hardwood & Engineered
                  </Link>
                  <Link to="/materials/glass" className="mat-quick-link">
                    🪟 Tempered & Architectural Glass
                  </Link>
                  <Link to="/materials/paint" className="mat-quick-link">
                    🎨 Emulsion, Satin & Lime Finishes
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Three Category Cards ──────────────────────────── */}
      <section className="section-padding bg-white" id="materials-pillars">
        <div className="container">
          <SectionTitle
            label="Three Core Pillars"
            title="Essential Architectural Elements"
            subtitle="Every interior is built on wood, enhanced with glass, and illuminated with paint. Select each category to explore technical properties and configure preferences."
          />

          <div className="row g-4">
            {categoryList.map((cat) => (
              <div key={cat.id} className="col-12 col-md-4">
                <div className="material-pillar-card" style={{ '--cat-accent': cat.accent, '--cat-bg': cat.bg }}>
                  {/* Image Cover */}
                  <div className="mat-card-media-wrap overflow-hidden position-relative">
                    <img
                      src={cat.image}
                      alt={`${cat.label} material category`}
                      className="mat-card-img"
                      loading="lazy"
                    />
                    <div className="mat-card-overlay" />
                    <span className="mat-card-count-badge">{cat.count} Variants</span>
                    <div className="mat-card-icon-emblem">
                      {cat.icon}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="mat-card-body">
                    <h2 className="h4 text-serif fw-bold text-main mb-2">{cat.label}</h2>
                    <p className="mat-card-desc mb-4">{cat.description}</p>

                    <Link to={`/materials/${cat.id}`} className="btn-material-explore mt-auto">
                      <span>Explore {cat.label} Materials</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Preference Summary ─────────────────────────────── */}
      <section className="section-padding bg-warm border-top">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <MaterialPreferenceSummary
                preferences={preferences}
                onRemove={removeMaterial}
                onClear={clearAll}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Full Width CTA with Background Image ─────────── */}
      <section className="materials-cta-section position-relative overflow-hidden text-center text-white">
        <div className="materials-cta-bg-wrap">
          <img src={materialsCtaBg} alt="Interior Architecture Consultation" className="materials-cta-bg-img" />
          <div className="materials-cta-bg-overlay"></div>
        </div>
        <div className="container position-relative z-2 py-5">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <span className="text-uppercase text-gold letter-spacing-widest fs-7 fw-bold d-block mb-3">
                — MATERIAL CURATION SERVICE —
              </span>
              <h2 className="display-5 text-serif fw-bold text-white mb-3">
                Need Physical Swatches & Samples?
              </h2>
              <p className="lead text-white-50 mb-4" style={{ maxWidth: '620px', margin: '0 auto' }}>
                Book an in-person design consultation with our partner studios to feel timber grains, compare glass tint transparencies, and inspect real-life paint swatches under your home\'s lighting.
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link to="/contact" className="btn btn-luxury-gold px-4 py-3">
                  BOOK EXPERT CONSULTATION
                </Link>
                <Link to="/companies" className="btn btn-luxury-outline px-4 py-3">
                  BROWSE DESIGN FIRMS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Materials;


