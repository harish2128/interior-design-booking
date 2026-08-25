import { Link } from 'react-router-dom';
import './Services.css';

function Services() {
  return (
    <div className="services-page">
      {/* ─── SERVICES HERO ──────────────────────────────────────── */}
      <section className="services-hero">
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <span className="services-subtitle d-block mb-3">Our Services</span>
              <h1 className="display-4 services-title mb-4">
                Everything You Need to Plan Your Interior
              </h1>
              <p className="lead text-muted mb-0" style={{ lineHeight: 1.8 }}>
                Explore designs, understand materials, compare interior companies and book consultations — all in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICE CARDS ──────────────────────────────────────── */}
      <section className="services-section services-section-border">
        <div className="container">
          <div className="row g-4">
            {/* Service 1 */}
            <div className="col-md-6 col-lg-4">
              <div className="service-feature-card">
                <div className="service-card-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="service-card-title">Interior Design Exploration</h2>
                <p className="service-card-desc">
                  Browse curated interior ideas for living rooms, bedrooms, kitchens and bathrooms.
                </p>
                <Link to="/designs" className="btn btn-luxury service-card-btn">
                  Explore Designs
                </Link>
              </div>
            </div>

            {/* Service 2 */}
            <div className="col-md-6 col-lg-4">
              <div className="service-feature-card">
                <div className="service-card-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="service-card-title">Material Guidance</h2>
                <p className="service-card-desc">
                  Learn about wood, glass and paint options, including durability, appearance, maintenance and suitable applications.
                </p>
                <Link to="/materials" className="btn btn-luxury service-card-btn">
                  Explore Materials
                </Link>
              </div>
            </div>

            {/* Service 3 */}
            <div className="col-md-6 col-lg-4">
              <div className="service-feature-card">
                <div className="service-card-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="service-card-title">Company Comparison</h2>
                <p className="service-card-desc">
                  Compare the four available interior design companies based on rating, pricing, services, experience and materials.
                </p>
                <Link to="/compare" className="btn btn-luxury service-card-btn">
                  Compare Companies
                </Link>
              </div>
            </div>

            {/* Service 4 */}
            <div className="col-md-6 col-lg-4">
              <div className="service-feature-card">
                <div className="service-card-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="service-card-title">Consultation Booking</h2>
                <p className="service-card-desc">
                  Select a company, design preference, materials, project details, date and customer information to book a consultation.
                </p>
                <Link to="/contact" className="btn btn-luxury service-card-btn">
                  Book Consultation
                </Link>
              </div>
            </div>

            {/* Service 5 */}
            <div className="col-md-6 col-lg-4">
              <div className="service-feature-card">
                <div className="service-card-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="service-card-title">Wishlist / Saved Designs</h2>
                <p className="service-card-desc">
                  Save preferred interior designs for future reference. Access them quickly inside your profile.
                </p>
                <Link to="/profile" className="btn btn-luxury service-card-btn">
                  View Saved Designs
                </Link>
              </div>
            </div>

            {/* Service 6 */}
            <div className="col-md-6 col-lg-4">
              <div className="service-feature-card">
                <div className="service-card-icon-wrap">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h2 className="service-card-title">Profile & My Bookings</h2>
                <p className="service-card-desc">
                  View profile details, update contact parameters, and check previously confirmed consultation bookings.
                </p>
                <Link to="/profile" className="btn btn-luxury service-card-btn">
                  My Profile
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW OUR SERVICE WORKS ────────────────────────────── */}
      <section className="services-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="services-subtitle d-block mb-2">Process Workflow</span>
            <h2 className="h1 text-serif fw-bold text-main">How Our Service Works</h2>
          </div>

          <div className="row g-4 steps-container">
            {/* Step 1 */}
            <div className="col-md-6 col-lg-3">
              <div className="step-card">
                <span className="step-number">01</span>
                <h3 className="step-title">Explore Designs</h3>
                <p className="text-muted small mb-0">
                  Search through living room, bedroom, kitchen, and bathroom concepts to discover your favorite styles.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="col-md-6 col-lg-3">
              <div className="step-card">
                <span className="step-number">02</span>
                <h3 className="step-title">Select Materials</h3>
                <p className="text-muted small mb-0">
                  Compare quality wood, glass, and wall paints to choose textures that fit your budget and durability expectations.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="col-md-6 col-lg-3">
              <div className="step-card">
                <span className="step-number">03</span>
                <h3 className="step-title">Compare Companies</h3>
                <p className="text-muted small mb-0">
                  Contrast leading designers side-by-side on prices, specialties, and experience parameters.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="col-md-6 col-lg-3">
              <div className="step-card">
                <span className="step-number">04</span>
                <h3 className="step-title">Book Consultation</h3>
                <p className="text-muted small mb-0">
                  Confirm an appointment slot with your chosen design studio to start your design execution.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;
