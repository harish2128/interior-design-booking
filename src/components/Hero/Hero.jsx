import { Link } from 'react-router-dom';
import heroImg from '../../assets/hero_interior.png';
import './Hero.css';

function Hero() {
  return (
    <header className="hero-section position-relative bg-warm">
      <div className="container">
        <div className="row align-items-center g-5 py-3">
          {/* Left Column Content */}
          <div className="col-lg-6 hero-text-area text-center text-lg-start">
            <span className="hero-label text-uppercase text-accent letter-spacing-widest fw-semibold d-block mb-3">
              Design Your Dream Space
            </span>
            <h1 className="hero-heading text-serif display-4 fw-bold text-main mb-3">
              Beautiful Interiors,<br />Designed Around You.
            </h1>
            <p className="hero-description text-muted lead mb-4 pe-lg-4">
              Discover trusted interior designers, compare leading design companies, explore inspiring spaces, and book your consultation in one place.
            </p>
            
            {/* CTA Buttons */}
            <div className="hero-ctas d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mb-4">
              <Link to="/designs" className="btn btn-luxury d-inline-flex align-items-center justify-content-center">
                Explore Designs
              </Link>
              <Link to="/contact" className="btn btn-luxury-outline d-inline-flex align-items-center justify-content-center">
                Book Consultation
              </Link>
            </div>
            
            {/* Trust Indicator */}
            <div className="hero-trust d-flex align-items-center justify-content-center justify-content-lg-start">
              <span className="trust-indicator text-muted-small text-uppercase">
                Trusted Designers &bull; Verified Companies &bull; Easy Booking
              </span>
            </div>
          </div>
          
          {/* Right Column Visuals */}
          <div className="col-lg-6 hero-visual-area">
            <div className="hero-image-container position-relative mx-auto ms-lg-auto">
              <img 
                src={heroImg} 
                alt="Luxury Modern Living Room Interior" 
                className="img-fluid rounded hero-image shadow-floating" 
                loading="eager"
              />
              
              {/* Floating Badge (500+ Spaces Designed) */}
              <div className="hero-floating-badge shadow-floating d-flex flex-column align-items-start p-3">
                <span className="badge-number text-accent fw-bold display-6">500+</span>
                <span className="badge-text text-uppercase fw-semibold text-main letter-spacing-wide">
                  Beautiful Spaces Designed
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Hero;
