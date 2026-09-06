import { Link } from 'react-router-dom';
import aboutHeroBg from '../../assets/about_hero_bg.jpg';
import storyInteriorImg from '../../assets/inspire_living.png';
import ctaInteriorBg from '../../assets/designs_hero_bg.jpg';
import './About.css';

function About() {
  return (
    <div className="about-page">
      {/* ─── 1. HERO SECTION WITH CLEAR ARCHITECTURAL BACKGROUND ──────────── */}
      <section className="about-hero-section position-relative overflow-hidden">
        <div className="about-hero-bg-wrap">
          <img
            src={aboutHeroBg}
            alt="Luxury Architectural Design Studio with Floorplans and Material Samples"
            className="about-hero-bg-img"
          />
          {/* Subtle Ambient Vignette - Keeps the studio drafting tables, blueprints, and materials clearly visible */}
          <div className="about-hero-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="row justify-content-center text-center">
            <div className="col-xl-9 col-lg-10">
              {/* Breadcrumb Navigation */}
              <nav aria-label="breadcrumb" className="mb-3 d-inline-block">
                <ol className="breadcrumb about-breadcrumb px-3 py-1 rounded-pill mb-0">
                  <li className="breadcrumb-item">
                    <Link to="/" className="text-white-50 text-decoration-none">Home</Link>
                  </li>
                  <li className="breadcrumb-item active text-white" aria-current="page">
                    About Us
                  </li>
                </ol>
              </nav>

              {/* Eyebrow Pill */}
              <div className="mb-3">
                <span className="about-eyebrow-pill">
                  <span className="eyebrow-dot"></span>
                  TAMIL NADU ARCHITECTURAL COLLECTIVE
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="about-hero-title text-serif text-white fw-bold mb-3">
                Where Visionary Architecture <br className="d-none d-md-block" />
                <span className="text-accent-gold">Meets Everyday Living</span>
              </h1>

              {/* Gold Divider */}
              <div className="about-gold-divider mx-auto mb-3"></div>

              {/* Subheading */}
              <p className="about-hero-lead text-white-50 lead mx-auto mb-4">
                InteriorSpace unites aesthetic discovery, material transparency, and direct studio booking into a single digital ecosystem — empowering homeowners across Chennai, Coimbatore, Madurai, and Trichy.
              </p>

              {/* CTAs */}
              <div className="d-flex justify-content-center gap-3 flex-wrap mt-4">
                <Link to="/contact" className="btn btn-luxury px-4 py-3">
                  <span>Book Free Consultation</span>
                  <svg className="ms-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
                <Link to="/designs" className="btn btn-luxury-outline text-white border-white-50 px-4 py-3">
                  <span>Explore Portfolio</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. FLOATING CREDENTIALS & STATS STRIP ────────────────────────── */}
      <section className="about-stats-bar-section">
        <div className="container">
          <div className="about-stats-glass-bar">
            <div className="about-stat-col">
              <span className="stat-number">500+</span>
              <span className="stat-label">Curated Living Spaces</span>
              <span className="stat-sub">Across 4 major metro regions</span>
            </div>
            <div className="stat-v-divider"></div>
            <div className="about-stat-col">
              <span className="stat-number">100%</span>
              <span className="stat-label">Verified Studios</span>
              <span className="stat-sub">Inspected site portfolios</span>
            </div>
            <div className="stat-v-divider"></div>
            <div className="about-stat-col">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years Heritage</span>
              <span className="stat-sub">Architectural craftsmanship</span>
            </div>
            <div className="stat-v-divider"></div>
            <div className="about-stat-col">
              <span className="stat-number">★ 4.9</span>
              <span className="stat-label">Client Satisfaction</span>
              <span className="stat-sub">Verified homeowner reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 3. OUR STORY & PHILOSOPHY ────────────────────────────────────── */}
      <section className="about-story-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="story-img-showcase position-relative">
                <img
                  src={storyInteriorImg}
                  alt="Contemporary Tamil Nadu Living Room"
                  className="story-main-img"
                />
                <div className="story-badge-glass">
                  <div className="story-badge-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 21h18M3 10h18M5 10v11M19 10v11M9 10v11M15 10v11M12 3l9 7H3l9-7z"/>
                    </svg>
                  </div>
                  <div>
                    <span className="story-badge-title">Tamil Nadu Heritage</span>
                    <span className="story-badge-sub">Chennai • Coimbatore • Madurai • Trichy</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <span className="about-section-eyebrow">— OUR ORIGIN & PHILOSOPHY —</span>
              <h2 className="story-heading text-serif fw-bold mb-3">
                Redefining the Journey from Inspiration to Reality
              </h2>
              <div className="story-accent-line mb-4"></div>
              <p className="story-text mb-3">
                Traditional interior design often requires homeowners to navigate fragmented quotations, opaque vendor markups, conflicting material jargon, and endless site visits before receiving any clarity.
              </p>
              <p className="story-text mb-4">
                <strong>InteriorSpace was created to change that forever.</strong> We bring verified studio credentials, transparent per-square-foot cost metrics, interactive material insights (from natural teak to fluted acoustic glass), and guaranteed consultation slots into one unified digital journey.
              </p>

              <div className="story-highlights-list">
                <div className="story-highlight-item">
                  <div className="highlight-icon-wrap">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <strong>100% Verified Firms:</strong> Only vetted architectural teams with inspected builds.
                  </div>
                </div>
                <div className="story-highlight-item">
                  <div className="highlight-icon-wrap">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <strong>Side-by-Side Comparison:</strong> Transparent budgets, execution timelines, and aesthetic styles.
                  </div>
                </div>
                <div className="story-highlight-item">
                  <div className="highlight-icon-wrap">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div>
                    <strong>Zero Middleman Margins:</strong> Clear itemized Bill of Quantities (BOQ) with realistic pricing.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. CORE PILLARS (WHAT DRIVES US - REDESIGNED LUXURY CARDS) ───── */}
      <section className="about-mission-section position-relative overflow-hidden">
        {/* Subtle architectural grid pattern background */}
        <div className="mission-bg-accent"></div>

        <div className="container position-relative z-2">
          <div className="text-center mb-5">
            <span className="about-section-eyebrow">— WHAT DRIVES US —</span>
            <h2 className="section-main-heading text-serif fw-bold">Our Four Core Pillars</h2>
            <div className="designs-gold-divider mx-auto mb-3"></div>
            <p className="section-sub-heading text-muted mx-auto">
              Every feature on InteriorSpace is engineered to give homeowners complete confidence, transparency, and creative control over their living environments.
            </p>
          </div>

          <div className="row g-4">
            {/* Pillar 01 */}
            <div className="col-md-6 col-lg-3 d-flex">
              <div className="pillar-luxury-card w-100 d-flex flex-column">
                <div className="pillar-card-header d-flex align-items-center justify-content-between mb-4">
                  <span className="pillar-num text-serif">01</span>
                  <div className="pillar-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon>
                    </svg>
                  </div>
                </div>
                <h3 className="pillar-title text-serif h5 fw-bold mb-3">Simplify Discovery</h3>
                <p className="pillar-desc mb-4 flex-grow-1">
                  Browse curated living rooms, modular kitchens, serene master suites, and spa bathrooms organized by design aesthetic and architectural mood.
                </p>
                <div className="pillar-footer pt-3 border-top">
                  <span className="pillar-tag">
                    <span className="tag-dot"></span> 16+ Curated Styles
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 02 */}
            <div className="col-md-6 col-lg-3 d-flex">
              <div className="pillar-luxury-card w-100 d-flex flex-column">
                <div className="pillar-card-header d-flex align-items-center justify-content-between mb-4">
                  <span className="pillar-num text-serif">02</span>
                  <div className="pillar-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                      <polyline points="9 12 11 14 15 10"></polyline>
                    </svg>
                  </div>
                </div>
                <h3 className="pillar-title text-serif h5 fw-bold mb-3">Uncompromising Transparency</h3>
                <p className="pillar-desc mb-4 flex-grow-1">
                  Review genuine client ratings, verified portfolio photography, and realistic project budgets without hidden vendor surcharges or surprise add-ons.
                </p>
                <div className="pillar-footer pt-3 border-top">
                  <span className="pillar-tag">
                    <span className="tag-dot"></span> Itemized BOQ Costing
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 03 */}
            <div className="col-md-6 col-lg-3 d-flex">
              <div className="pillar-luxury-card w-100 d-flex flex-column">
                <div className="pillar-card-header d-flex align-items-center justify-content-between mb-4">
                  <span className="pillar-num text-serif">03</span>
                  <div className="pillar-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7"></rect>
                      <rect x="14" y="3" width="7" height="7"></rect>
                      <rect x="14" y="14" width="7" height="7"></rect>
                      <rect x="3" y="14" width="7" height="7"></rect>
                    </svg>
                  </div>
                </div>
                <h3 className="pillar-title text-serif h5 fw-bold mb-3">Demystify Materials</h3>
                <p className="pillar-desc mb-4 flex-grow-1">
                  Empower homeowners with deep material knowledge across solid woods, engineered veneers, toughened fluted glass, and low-VOC mineral finishes.
                </p>
                <div className="pillar-footer pt-3 border-top">
                  <span className="pillar-tag">
                    <span className="tag-dot"></span> Technical Specs
                  </span>
                </div>
              </div>
            </div>

            {/* Pillar 04 */}
            <div className="col-md-6 col-lg-3 d-flex">
              <div className="pillar-luxury-card w-100 d-flex flex-column">
                <div className="pillar-card-header d-flex align-items-center justify-content-between mb-4">
                  <span className="pillar-num text-serif">04</span>
                  <div className="pillar-icon-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                </div>
                <h3 className="pillar-title text-serif h5 fw-bold mb-3">Effortless Booking</h3>
                <p className="pillar-desc mb-4 flex-grow-1">
                  Schedule direct consultations with senior interior architects with your preferred dates, times, and space parameters in just 3 clicks.
                </p>
                <div className="pillar-footer pt-3 border-top">
                  <span className="pillar-tag">
                    <span className="tag-dot"></span> Instant Calendar Lock
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 5. WHY CLIENTS CHOOSE US (LUXURY GRID) ───────────────────────── */}
      <section className="about-why-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="about-section-eyebrow">— ARCHITECTURAL STANDARD —</span>
            <h2 className="section-main-heading text-serif fw-bold">Designed for Seamless Planning</h2>
            <div className="designs-gold-divider mx-auto mb-3"></div>
            <p className="section-sub-heading text-muted mx-auto">
              We bridge the gap between creative interior design and dependable engineering delivery.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="why-luxury-box">
                <div className="why-icon-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                </div>
                <div>
                  <h3 className="why-box-title">Curated Aesthetic Exploration</h3>
                  <p className="why-box-text">High-resolution layouts categorized by Scandinavian, Japandi, Contemporary, and Minimal styles.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="why-luxury-box">
                <div className="why-icon-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                    <line x1="8" y1="21" x2="16" y2="21"></line>
                    <line x1="12" y1="17" x2="12" y2="21"></line>
                  </svg>
                </div>
                <div>
                  <h3 className="why-box-title">Multi-Studio Comparison</h3>
                  <p className="why-box-text">Compare Chennai, Coimbatore, Madurai, and Trichy studios side-by-side with verified portfolios.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="why-luxury-box">
                <div className="why-icon-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="why-box-title">Comprehensive Material Library</h3>
                  <p className="why-box-text">In-depth performance parameters for woods, laminates, quartz counters, and designer hardware.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="why-luxury-box">
                <div className="why-icon-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="1" x2="12" y2="23"></line>
                    <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                </div>
                <div>
                  <h3 className="why-box-title">Direct Price Transparency</h3>
                  <p className="why-box-text">Fair market cost brackets and itemized estimates with zero middleman commissions.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="why-luxury-box">
                <div className="why-icon-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                </div>
                <div>
                  <h3 className="why-box-title">Instant Digital Booking</h3>
                  <p className="why-box-text">Lock in 1-on-1 designer meetings and receive instant calendar confirmations and briefing sheets.</p>
                </div>
              </div>
            </div>

            <div className="col-md-6 col-lg-4">
              <div className="why-luxury-box">
                <div className="why-icon-gold">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
                <div>
                  <h3 className="why-box-title">Personal Client Portal</h3>
                  <p className="why-box-text">Manage your active bookings, saved design concepts, and designer correspondence in one place.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 6. ABOUT CTA WITH CLEAR INTERIOR BACKGROUND ────────────────── */}
      <section className="about-cta-showcase position-relative overflow-hidden">
        <div className="about-cta-bg-wrap">
          <img
            src={ctaInteriorBg}
            alt="Warm Luxury Living Room - Clear Architectural Background"
            className="about-cta-bg-img"
          />
          <div className="about-cta-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2 py-5">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <div className="about-cta-glass-card text-center">
                <span className="cta-eyebrow-pill mb-3">— START YOUR DESIGN JOURNEY —</span>
                <h2 className="display-5 fw-bold text-serif text-white mb-3">
                  Ready to Craft Your <span className="text-accent-gold">Dream Space?</span>
                </h2>
                <div className="designs-gold-divider mx-auto mb-3"></div>
                <p className="cta-main-subtitle text-white-50 mx-auto mb-4">
                  Connect with experienced regional interior designers, review custom layout concepts, and receive transparent pricing estimates today.
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/contact" className="btn btn-luxury px-5 py-3 fs-6">
                    <span>Book Free Consultation</span>
                    <svg className="ms-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                  <Link to="/designs" className="btn btn-luxury-outline text-white border-white-50 px-5 py-3 fs-6">
                    <span>Explore All Designs</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
