import { Link } from 'react-router-dom';
import './About.css';

function About() {
  return (
    <div className="about-page">
      {/* ─── ABOUT HERO ─────────────────────────────────────────── */}
      <section className="about-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="about-subtitle d-block mb-3">About InteriorSpace</span>
              <h1 className="display-4 about-title mb-4">
                Designing Better Spaces,<br />Making Better Choices
              </h1>
              <p className="lead text-muted mb-4" style={{ lineHeight: 1.8 }}>
                InteriorSpace is a modern interior design booking platform that helps users explore design ideas, understand materials, compare trusted interior design companies, and plan their spaces with confidence.
              </p>
              <div className="d-flex gap-3">
                <Link to="/contact" className="btn btn-luxury px-4 py-3 text-uppercase font-semibold">
                  Book Consultation
                </Link>
                <Link to="/services" className="btn btn-outline-secondary px-4 py-3 text-uppercase font-semibold" style={{ borderRadius: '4px' }}>
                  Our Services
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-hero-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80"
                  alt="Premium Luxury Interior Layout"
                  className="about-hero-img"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR STORY ──────────────────────────────────────────── */}
      <section className="about-section about-section-border">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="about-subtitle d-block mb-3">Our Story</span>
              <h2 className="h1 text-serif fw-bold text-main mb-4">How It Began</h2>
              <p className="text-muted fs-5 mb-4" style={{ lineHeight: 1.8 }}>
                Traditional interior design selection often requires customers to visit multiple designers, collect quotations separately, compare unclear pricing, and make material decisions without enough information.
              </p>
              <p className="text-muted fs-5 mb-0" style={{ lineHeight: 1.8 }}>
                InteriorSpace simplifies this process by bringing design discovery, material knowledge, company comparison, and booking into one digital platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── OUR MISSION ────────────────────────────────────────── */}
      <section className="about-section about-section-border">
        <div className="container">
          <div className="text-center mb-5">
            <span className="about-subtitle d-block mb-2">Our Mission</span>
            <h2 className="h1 text-serif fw-bold text-main">What Drives Us</h2>
          </div>
          <div className="row g-4">
            {/* Card 1 */}
            <div className="col-md-6 col-lg-3">
              <div className="mission-card">
                <span className="mission-number d-block mb-3">01</span>
                <h3 className="h5 fw-bold text-serif text-main mb-3">Simplify Design Discovery</h3>
                <p className="text-muted small mb-0">
                  Help users explore interior design ideas easily.
                </p>
              </div>
            </div>
            {/* Card 2 */}
            <div className="col-md-6 col-lg-3">
              <div className="mission-card">
                <span className="mission-number d-block mb-3">02</span>
                <h3 className="h5 fw-bold text-serif text-main mb-3">Improve Transparency</h3>
                <p className="text-muted small mb-0">
                  Show clear company information, ratings and pricing.
                </p>
              </div>
            </div>
            {/* Card 3 */}
            <div className="col-md-6 col-lg-3">
              <div className="mission-card">
                <span className="mission-number d-block mb-3">03</span>
                <h3 className="h5 fw-bold text-serif text-main mb-3">Educate About Materials</h3>
                <p className="text-muted small mb-0">
                  Help users understand wood, glass and paint options.
                </p>
              </div>
            </div>
            {/* Card 4 */}
            <div className="col-md-6 col-lg-3">
              <div className="mission-card">
                <span className="mission-number d-block mb-3">04</span>
                <h3 className="h5 fw-bold text-serif text-main mb-3">Make Booking Easier</h3>
                <p className="text-muted small mb-0">
                  Provide a simple consultation booking experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY INTERIORSPACE ──────────────────────────────────── */}
      <section className="about-section about-section-border">
        <div className="container">
          <div className="text-center mb-5">
            <span className="about-subtitle d-block mb-2">Why Choose Us</span>
            <h2 className="h1 text-serif fw-bold text-main">Designed for Seamless Planning</h2>
          </div>
          <div className="row g-4">
            {/* Feature 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="why-feature-item">
                <div className="why-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="h6 fw-bold text-serif text-main mb-2">Easy design exploration</h3>
                  <p className="text-muted small mb-0">Browse through hundreds of rooms and curated concepts instantly.</p>
                </div>
              </div>
            </div>
            {/* Feature 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="why-feature-item">
                <div className="why-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="h6 fw-bold text-serif text-main mb-2">Four-company comparison</h3>
                  <p className="text-muted small mb-0">Compare elite studios side-by-side on rating, experience, and pricing.</p>
                </div>
              </div>
            </div>
            {/* Feature 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="why-feature-item">
                <div className="why-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="h6 fw-bold text-serif text-main mb-2">Material knowledge</h3>
                  <p className="text-muted small mb-0">Gain clarity on wood species, glass treatments, and wall paints.</p>
                </div>
              </div>
            </div>
            {/* Feature 4 */}
            <div className="col-md-6 col-lg-4">
              <div className="why-feature-item">
                <div className="why-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="h6 fw-bold text-serif text-main mb-2">Transparent pricing</h3>
                  <p className="text-muted small mb-0">Review clear per-sq-ft rates with no hidden commissions or surcharges.</p>
                </div>
              </div>
            </div>
            {/* Feature 5 */}
            <div className="col-md-6 col-lg-4">
              <div className="why-feature-item">
                <div className="why-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="h6 fw-bold text-serif text-main mb-2">Simple booking</h3>
                  <p className="text-muted small mb-0">Book custom free consultations with your preferred design studio instantly.</p>
                </div>
              </div>
            </div>
            {/* Feature 6 */}
            <div className="col-md-6 col-lg-4">
              <div className="why-feature-item">
                <div className="why-icon-wrap">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h3 className="h6 fw-bold text-serif text-main mb-2">User-friendly interface</h3>
                  <p className="text-muted small mb-0">Navigate booking checklists and user accounts smoothly on mobile.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── ABOUT CTA ──────────────────────────────────────────── */}
      <section className="about-cta-section text-center">
        <div className="about-cta-glow"></div>
        <div className="container position-relative z-2">
          <h2 className="display-5 text-serif fw-bold text-white mb-3">
            Start Your Interior Journey
          </h2>
          <p className="lead text-muted-light mb-5 mx-auto" style={{ maxWidth: '600px', fontSize: '1.1rem' }}>
            Find the right look, select matching materials, compare top studios, and book a verified design consultation today.
          </p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link to="/designs" className="btn btn-luxury px-5 py-3 fs-6">
              Explore Designs
            </Link>
            <Link to="/contact" className="btn btn-outline-light px-5 py-3 fs-6" style={{ borderRadius: '4px' }}>
              Book Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
