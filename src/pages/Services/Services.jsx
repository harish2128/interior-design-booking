import { Link } from 'react-router-dom';
import servicesHeroBg from '../../assets/inspire_living.png';
import srvExplorationImg from '../../assets/service_home.png';
import srvMaterialsImg from '../../assets/service_kitchen.png';
import srvComparisonImg from '../../assets/inspire_kitchen.png';
import srvBookingImg from '../../assets/service_office.png';
import srvWishlistImg from '../../assets/service_bedroom.png';
import srvPortalImg from '../../assets/inspire_bedroom.png';
import ctaInteriorBg from '../../assets/steps_bg.jpg';
import './Services.css';

function Services() {
  const servicesList = [
    {
      id: 1,
      title: 'Interior Design Exploration',
      subtitle: 'Living Rooms • Bedrooms • Kitchens • Bathrooms',
      desc: 'Browse hundreds of curated spatial concepts spanning Scandinavian, Neo-Classic, Minimalist, and Contemporary styles tailored for Indian homes.',
      image: srvExplorationImg,
      link: '/designs',
      btnText: 'Explore Spaces',
      badge: 'Curated'
    },
    {
      id: 2,
      title: 'Material Guidance & Specs',
      subtitle: 'Hardwoods • Toughened Glass • Premium Paints',
      desc: 'Understand durability ratings, moisture resistance, maintenance cycles, and acoustic properties before finalizing material combinations.',
      image: srvMaterialsImg,
      link: '/materials',
      btnText: 'Material Library',
      badge: 'Technical'
    },
    {
      id: 3,
      title: 'Studio & Company Comparison',
      subtitle: 'Verified Tamil Nadu Architectural Firms',
      desc: 'Compare leading studios in Chennai, Coimbatore, Madurai, and Trichy side-by-side on verified ratings, pricing tiers, and execution timelines.',
      image: srvComparisonImg,
      link: '/compare',
      btnText: 'Compare Studios',
      badge: 'Verified'
    },
    {
      id: 4,
      title: '1-on-1 Consultation Booking',
      subtitle: 'Complimentary Initial 3D Spatial Concepts',
      desc: 'Lock in direct consultation slots with senior design architects. Share your floor plan, style choices, and budget for tailored estimates.',
      image: srvBookingImg,
      link: '/contact',
      btnText: 'Book Consultation',
      badge: 'Popular'
    },
    {
      id: 5,
      title: 'Curated Moodboards & Wishlist',
      subtitle: 'Save & Compare Your Favorite Layouts',
      desc: 'Bookmark inspirational room layouts, create personalized aesthetic collections, and share moodboards directly with your assigned designer.',
      image: srvWishlistImg,
      link: '/profile',
      btnText: 'My Saved Spaces',
      badge: 'Personalized'
    },
    {
      id: 6,
      title: 'Client Portal & Project Tracking',
      subtitle: 'Active Bookings • Direct Helpline • Quotes',
      desc: 'Review appointment schedules, update design briefs, re-schedule consultation dates, and access milestone deliverables smoothly in your dashboard.',
      image: srvPortalImg,
      link: '/my-bookings',
      btnText: 'Client Portal',
      badge: 'Management'
    }
  ];

  return (
    <div className="services-page">
      {/* ─── 1. SERVICES HERO WITH LUXURY INTERIOR BACKGROUND ─────────── */}
      <section className="services-hero-section">
        <div className="services-hero-bg-wrap">
          <img
            src={servicesHeroBg}
            alt="Contemporary Architecture Interior"
            className="services-hero-bg-img"
          />
          <div className="services-hero-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <div className="services-hero-glass-card text-center">
                <span className="services-eyebrow-pill mb-3">
                  — COMPREHENSIVE INTERIOR SOLUTIONS —
                </span>
                <h1 className="services-main-title text-serif text-white mb-3">
                  Everything You Need to <span className="text-accent-gold">Plan Your Interior</span>
                </h1>
                <p className="services-main-lead mx-auto mb-4">
                  From initial 3D conceptual discovery to deep material transparency and verified studio consultations — we provide the end-to-end infrastructure for your dream home.
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/contact" className="btn btn-luxury-gold px-5 py-3 fs-6">
                    <span>BOOK FREE CONSULTATION</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                  <Link to="/compare" className="btn btn-luxury-outline px-4 py-3 fs-6">
                    <span>COMPARE STUDIOS</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. SERVICE CARDS SHOWCASE GRID ───────────────────────────── */}
      <section className="services-grid-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="services-section-eyebrow">— OUR CAPABILITIES —</span>
            <h2 className="section-main-heading text-serif fw-bold">Integrated Design Services</h2>
            <p className="section-sub-heading text-muted mx-auto">
              Every service is engineered to save you weeks of legwork, eliminate guesswork, and guarantee high-end architectural outcomes.
            </p>
          </div>

          <div className="row g-4">
            {servicesList.map((service) => (
              <div key={service.id} className="col-lg-4 col-md-6">
                <div className="service-luxury-card">
                  {/* Card Visual Header with Interior Photo */}
                  <div className="service-card-media-wrap">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="service-card-img"
                      loading="lazy"
                    />
                    <div className="service-card-media-overlay"></div>
                    <span className="service-badge-pill">{service.badge}</span>
                  </div>

                  {/* Card Content */}
                  <div className="service-card-body">
                    <span className="service-card-sub">{service.subtitle}</span>
                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-desc">{service.desc}</p>

                    <div className="service-card-footer mt-auto">
                      <Link to={service.link} className="service-action-btn">
                        <span>{service.btnText}</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3. PROCESS WORKFLOW (HOW OUR SERVICE WORKS) ──────────────── */}
      <section className="services-workflow-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="services-section-eyebrow">— PROCESS WORKFLOW —</span>
            <h2 className="section-main-heading text-serif fw-bold">How Our Service Works</h2>
            <p className="section-sub-heading text-muted mx-auto">
              A 4-step streamlined framework from initial discovery to milestone execution.
            </p>
          </div>

          <div className="row g-4">
            {/* Step 1 */}
            <div className="col-lg-3 col-md-6">
              <div className="workflow-step-card">
                <div className="workflow-step-header">
                  <span className="workflow-step-num">01</span>
                  <div className="workflow-step-icon">💡</div>
                </div>
                <h3 className="workflow-step-title">Explore Concepts</h3>
                <p className="workflow-step-desc">
                  Browse living rooms, modular kitchens, and master bedrooms to pinpoint your aesthetic tastes.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="col-lg-3 col-md-6">
              <div className="workflow-step-card">
                <div className="workflow-step-header">
                  <span className="workflow-step-num">02</span>
                  <div className="workflow-step-icon">🔬</div>
                </div>
                <h3 className="workflow-step-title">Select Materials</h3>
                <p className="workflow-step-desc">
                  Compare natural woods, laminates, and performance finishes tailored for Tamil Nadu climates.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="col-lg-3 col-md-6">
              <div className="workflow-step-card">
                <div className="workflow-step-header">
                  <span className="workflow-step-num">03</span>
                  <div className="workflow-step-icon">⚖️</div>
                </div>
                <h3 className="workflow-step-title">Compare Studios</h3>
                <p className="workflow-step-desc">
                  Contrast leading designers side-by-side on verified ratings, pricing tiers, and previous portfolio works.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="col-lg-3 col-md-6">
              <div className="workflow-step-card">
                <div className="workflow-step-header">
                  <span className="workflow-step-num">04</span>
                  <div className="workflow-step-icon">📐</div>
                </div>
                <h3 className="workflow-step-title">Book Consultation</h3>
                <p className="workflow-step-desc">
                  Confirm an appointment slot with your chosen design studio to initiate spatial blueprinting.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── 4. BOTTOM CTA WITH INTERIOR BACKGROUND ───────────────────── */}
      <section className="services-cta-section">
        <div className="services-cta-bg-wrap">
          <img
            src={ctaInteriorBg}
            alt="Warm Luxury Living Room"
            className="services-cta-bg-img"
          />
          <div className="services-cta-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <div className="services-cta-glass-card text-center">
                <span className="services-eyebrow-pill mb-3">— BEGIN TODAY —</span>
                <h2 className="display-4 fw-bold text-serif text-white mb-3">
                  Let's Bring Your Space to <span className="text-accent-gold">Life</span>
                </h2>
                <p className="services-cta-subtitle mx-auto mb-4">
                  Schedule your complimentary session with our senior architectural team to review custom 3D concepts, layout options, and exact cost estimates.
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link to="/contact" className="btn btn-luxury-gold px-5 py-3 fs-6">
                    <span>BOOK FREE CONSULTATION</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                  <Link to="/designs" className="btn btn-luxury-outline px-5 py-3 fs-6">
                    <span>EXPLORE ALL DESIGNS</span>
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

export default Services;
