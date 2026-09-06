import { Link } from 'react-router-dom';

// Assets
import stepsLivingBg from '../../assets/steps_bg.jpg';
import livingRoomBg from '../../assets/inspire_living.png';
import cardImgDiscover from '../../assets/service_home.png';
import cardImgCompare from '../../assets/service_kitchen.png';
import cardImgBook from '../../assets/service_office.png';
import ctaInteriorBg from '../../assets/hero_interior.png';

// Reusable Components
import Hero from '../../components/Hero/Hero';
import SectionTitle from '../../components/SectionTitle/SectionTitle';
import ServiceCard from '../../components/ServiceCard/ServiceCard';
import DesignerCard from '../../components/DesignerCard/DesignerCard';
import CompanyCard from '../../components/CompanyCard/CompanyCard';

// Static Data
import { 
  servicesData, 
  designersData, 
  companiesData, 
  inspirationsData 
} from '../../data/homeData';

// Styles
import './Home.css';

function Home() {
  return (
    <div className="home-page">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Services Preview Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle 
            label="What We Offer" 
            title="Everything You Need to Create Your Perfect Space"
          />
          <div className="row g-4">
            {servicesData.map((service) => (
              <div key={service.id} className="col-xl-3 col-md-6">
                <ServiceCard 
                  image={service.image}
                  name={service.name}
                  description={service.description}
                  linkTo="/services"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section className="steps-showcase-section">
        {/* Section Background & Overlay */}
        <div className="steps-bg-wrap">
          <img 
            src={stepsLivingBg} 
            alt="Luxury Architectural Living Room Background" 
            className="steps-bg-img" 
          />
          <div className="steps-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          {/* Section Header */}
          <div className="text-center mb-5 steps-header">
            <span className="steps-eyebrow">
              — HOW IT WORKS —
            </span>
            <h2 className="display-5 fw-bold text-serif text-main mb-3 steps-title">
              Your Dream Interior in <span className="text-accent">3 Simple Steps</span>
            </h2>
            <p className="lead steps-subtitle mx-auto">
              Our streamlined process connects you with top talent and verified businesses to ensure a premium design journey.
            </p>
          </div>
          
          {/* Three Process Cards with Interior Background Images */}
          <div className="steps-cards-grid">
            {/* Card 01 – Discover */}
            <div className="process-card">
              <div className="process-card-bg-wrap">
                <img src={cardImgDiscover} alt="Discover Interior Spaces" className="process-card-bg-img" loading="lazy" />
                <div className="process-card-bg-overlay"></div>
              </div>
              <div className="process-card-inner">
                <div className="process-card-header">
                  <div className="process-icon-box" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"></circle>
                      <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      <line x1="11" y1="8" x2="11" y2="14"></line>
                      <line x1="8" y1="11" x2="14" y2="11"></line>
                    </svg>
                  </div>
                  <span className="process-step-num">01</span>
                </div>
                <div className="process-card-body">
                  <h3 className="process-card-title">Discover</h3>
                  <p className="process-card-desc">
                    Explore diverse interior styles, browse professional designer portfolios, and search leading companies.
                  </p>
                </div>
                <div className="process-card-footer">
                  <Link to="/designs" className="process-card-action" aria-label="Explore designs">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 02 – Compare */}
            <div className="process-card">
              <div className="process-card-bg-wrap">
                <img src={cardImgCompare} alt="Compare Interior Specialists" className="process-card-bg-img" loading="lazy" />
                <div className="process-card-bg-overlay"></div>
              </div>
              <div className="process-card-inner">
                <div className="process-card-header">
                  <div className="process-icon-box" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="20" x2="18" y2="10"></line>
                      <line x1="12" y1="20" x2="12" y2="4"></line>
                      <line x1="6" y1="20" x2="6" y2="14"></line>
                    </svg>
                  </div>
                  <span className="process-step-num">02</span>
                </div>
                <div className="process-card-body">
                  <h3 className="process-card-title">Compare</h3>
                  <p className="process-card-desc">
                    Evaluate interior specialists based on your visual preferences, budget constraints, rating history, and experience.
                  </p>
                </div>
                <div className="process-card-footer">
                  <Link to="/companies" className="process-card-action" aria-label="Compare companies">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>

            {/* Card 03 – Book */}
            <div className="process-card">
              <div className="process-card-bg-wrap">
                <img src={cardImgBook} alt="Book Interior Consultation" className="process-card-bg-img" loading="lazy" />
                <div className="process-card-bg-overlay"></div>
              </div>
              <div className="process-card-inner">
                <div className="process-card-header">
                  <div className="process-icon-box" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                      <line x1="16" y1="2" x2="16" y2="6"></line>
                      <line x1="8" y1="2" x2="8" y2="6"></line>
                      <line x1="3" y1="10" x2="21" y2="10"></line>
                    </svg>
                  </div>
                  <span className="process-step-num">03</span>
                </div>
                <div className="process-card-body">
                  <h3 className="process-card-title">Book</h3>
                  <p className="process-card-desc">
                    Schedule a consultation with your preferred designer or company to initiate your project customization.
                  </p>
                </div>
                <div className="process-card-footer">
                  <Link to="/contact" className="process-card-action" aria-label="Book consultation">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Designers Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle 
            label="Meet the Experts" 
            title="Designers Who Bring Ideas to Life"
          />
          <div className="row g-4">
            {designersData.map((designer) => (
              <div key={designer.id} className="col-lg-4 col-md-6 mx-auto">
                <DesignerCard designer={designer} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Company Comparison Preview Section */}
      <section className="companies-showcase-section">
        {/* Background Image & Overlay */}
        <div className="companies-bg-wrap">
          <img 
            src={livingRoomBg} 
            alt="Interior Company Selection Background" 
            className="companies-bg-img" 
          />
          <div className="companies-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2">
          {/* Header */}
          <div className="text-center mb-4 companies-header">
            <span className="companies-eyebrow">
              — COMPARE & CHOOSE —
            </span>
            <h2 className="display-5 fw-bold text-serif text-main mb-3 companies-title">
              Find the Right <span className="text-accent">Interior Company</span> for You
            </h2>
            <p className="lead companies-subtitle mx-auto">
              Explore top-rated interior design companies, compare their styles, pricing, and client reviews to choose the perfect partner for your dream space.
            </p>
          </div>

          {/* Trust & Verification Badges Bar */}
          <div className="companies-trust-bar mb-5">
            <div className="trust-badge-item">
              <span className="trust-badge-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </span>
              <span className="trust-badge-text">Verified Companies</span>
            </div>
            <div className="trust-badge-divider"></div>
            <div className="trust-badge-item">
              <span className="trust-badge-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </span>
              <span className="trust-badge-text">Trusted Designers</span>
            </div>
            <div className="trust-badge-divider"></div>
            <div className="trust-badge-item">
              <span className="trust-badge-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </span>
              <span className="trust-badge-text">Transparent Pricing</span>
            </div>
            <div className="trust-badge-divider"></div>
            <div className="trust-badge-item">
              <span className="trust-badge-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </span>
              <span className="trust-badge-text">Real Client Reviews</span>
            </div>
          </div>

          {/* 4 Featured Companies Showcase Grid */}
          <div className="companies-carousel-wrap position-relative">
            {/* Left Nav Arrow */}
            <button type="button" className="carousel-nav-btn carousel-prev" aria-label="Previous company">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className="companies-cards-grid">
              {/* Card 1: Aadhira Interiors */}
              <div className="company-preview-card">
                <div className="company-card-bg-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" 
                    alt="Aadhira Interiors Luxury Background" 
                    className="company-card-bg-img" 
                    loading="lazy" 
                  />
                  <div className="company-card-bg-overlay"></div>
                </div>

                <div className="company-card-inner">
                  <div className="company-card-top">
                    <div className="company-emblem-badge">
                      <svg width="52" height="52" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <rect width="48" height="48" rx="12" fill="url(#ai-grad)" />
                        <path d="M12 28L24 14L36 28" stroke="#f3c278" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M17 26V34H31V26" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                        <text x="24" y="32" fontFamily="Outfit, sans-serif" fontSize="11" fontWeight="800" fill="#f3c278" textAnchor="middle">AI</text>
                        <defs>
                          <linearGradient id="ai-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#1e2a24" />
                            <stop offset="1" stopColor="#111613" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <div className="company-rating-pill">
                      <span className="rating-star">★</span>
                      <span className="rating-num">4.8</span>
                    </div>
                  </div>

                  <div className="company-card-content">
                    <div className="company-identity-block">
                      <h3 className="company-name">Aadhira Interiors</h3>
                      <span className="company-location">📍 Chennai, Tamil Nadu</span>
                      <p className="company-card-tagline">Bespoke luxury residences & refined modernism</p>
                    </div>

                    <div className="company-styles-line">
                      <span>Modern</span>
                      <span className="style-bullet">•</span>
                      <span>Minimal</span>
                      <span className="style-bullet">•</span>
                      <span>Luxury</span>
                    </div>

                    <div className="company-card-footer-action">
                      <Link to="/companies/1" className="btn-explore-studio" aria-label="View Aadhira Interiors Studio Profile">
                        <span>Explore Studio</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Kovai Space Studio */}
              <div className="company-preview-card">
                <div className="company-card-bg-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" 
                    alt="Kovai Space Studio Background" 
                    className="company-card-bg-img" 
                    loading="lazy" 
                  />
                  <div className="company-card-bg-overlay"></div>
                </div>

                <div className="company-card-inner">
                  <div className="company-card-top">
                    <div className="company-emblem-badge">
                      <svg width="52" height="52" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <rect width="48" height="48" rx="12" fill="url(#ks-grad)" />
                        <path d="M24 12L36 19V31L24 38L12 31V19L24 12Z" stroke="#f3c278" strokeWidth="2" strokeLinejoin="round" />
                        <path d="M24 12V38M12 19L36 31M36 19L12 31" stroke="rgba(243,194,120,0.3)" strokeWidth="1.5" />
                        <text x="24" y="29" fontFamily="Outfit, sans-serif" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="middle">KS</text>
                        <defs>
                          <linearGradient id="ks-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#2c241d" />
                            <stop offset="1" stopColor="#18130e" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <div className="company-rating-pill">
                      <span className="rating-star">★</span>
                      <span className="rating-num">4.7</span>
                    </div>
                  </div>

                  <div className="company-card-content">
                    <div className="company-identity-block">
                      <h3 className="company-name">Kovai Space Studio</h3>
                      <span className="company-location">📍 Coimbatore, Tamil Nadu</span>
                      <p className="company-card-tagline">Contemporary functionality & biophilic design</p>
                    </div>

                    <div className="company-styles-line">
                      <span>Contemporary</span>
                      <span className="style-bullet">•</span>
                      <span>Functional</span>
                      <span className="style-bullet">•</span>
                      <span>Minimal</span>
                    </div>

                    <div className="company-card-footer-action">
                      <Link to="/companies/2" className="btn-explore-studio" aria-label="View Kovai Space Studio Profile">
                        <span>Explore Studio</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Madurai Heritage Interiors */}
              <div className="company-preview-card">
                <div className="company-card-bg-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80" 
                    alt="Madurai Heritage Interiors Background" 
                    className="company-card-bg-img" 
                    loading="lazy" 
                  />
                  <div className="company-card-bg-overlay"></div>
                </div>

                <div className="company-card-inner">
                  <div className="company-card-top">
                    <div className="company-emblem-badge">
                      <svg width="52" height="52" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <rect width="48" height="48" rx="12" fill="url(#mh-grad)" />
                        <path d="M14 16C14 16 19 13 24 13C29 13 34 16 34 16" stroke="#f3c278" strokeWidth="2.5" strokeLinecap="round" />
                        <path d="M16 17V33M24 17V33M32 17V33M13 34H35" stroke="#f3c278" strokeWidth="2" strokeLinecap="round" />
                        <text x="24" y="27" fontFamily="Outfit, sans-serif" fontSize="10" fontWeight="800" fill="#ffffff" textAnchor="middle">MH</text>
                        <defs>
                          <linearGradient id="mh-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#301e1a" />
                            <stop offset="1" stopColor="#1a0f0d" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <div className="company-rating-pill">
                      <span className="rating-star">★</span>
                      <span className="rating-num">4.6</span>
                    </div>
                  </div>

                  <div className="company-card-content">
                    <div className="company-identity-block">
                      <h3 className="company-name">Madurai Heritage Interiors</h3>
                      <span className="company-location">📍 Madurai, Tamil Nadu</span>
                      <p className="company-card-tagline">Timeless Dravidian architectural grace & luxury</p>
                    </div>

                    <div className="company-styles-line">
                      <span>Traditional</span>
                      <span className="style-bullet">•</span>
                      <span>Modern</span>
                      <span className="style-bullet">•</span>
                      <span>Elegant</span>
                    </div>

                    <div className="company-card-footer-action">
                      <Link to="/companies/3" className="btn-explore-studio" aria-label="View Madurai Heritage Interiors Profile">
                        <span>Explore Studio</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4: Trichy Urban Spaces */}
              <div className="company-preview-card">
                <div className="company-card-bg-wrap">
                  <img 
                    src="https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80" 
                    alt="Trichy Urban Spaces Background" 
                    className="company-card-bg-img" 
                    loading="lazy" 
                  />
                  <div className="company-card-bg-overlay"></div>
                </div>

                <div className="company-card-inner">
                  <div className="company-card-top">
                    <div className="company-emblem-badge">
                      <svg width="52" height="52" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <rect width="48" height="48" rx="12" fill="url(#tu-grad)" />
                        <path d="M14 34V20L22 14V34" stroke="#f3c278" strokeWidth="2" strokeLinejoin="round" />
                        <path d="M22 18L34 24V34" stroke="#f3c278" strokeWidth="2" strokeLinejoin="round" />
                        <path d="M11 35H37" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                        <text x="24" y="30" fontFamily="Outfit, sans-serif" fontSize="11" fontWeight="800" fill="#f3c278" textAnchor="middle">TU</text>
                        <defs>
                          <linearGradient id="tu-grad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#1f242b" />
                            <stop offset="1" stopColor="#111418" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>
                    <div className="company-rating-pill">
                      <span className="rating-star">★</span>
                      <span className="rating-num">4.7</span>
                    </div>
                  </div>

                  <div className="company-card-content">
                    <div className="company-identity-block">
                      <h3 className="company-name">Trichy Urban Spaces</h3>
                      <span className="company-location">📍 Tiruchirappalli, Tamil Nadu</span>
                      <p className="company-card-tagline">Urban spatial efficiency & contemporary elegance</p>
                    </div>

                    <div className="company-styles-line">
                      <span>Modern</span>
                      <span className="style-bullet">•</span>
                      <span>Premium</span>
                      <span className="style-bullet">•</span>
                      <span>Functional</span>
                    </div>

                    <div className="company-card-footer-action">
                      <Link to="/companies/4" className="btn-explore-studio" aria-label="View Trichy Urban Spaces Profile">
                        <span>Explore Studio</span>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Nav Arrow */}
            <button type="button" className="carousel-nav-btn carousel-next" aria-label="Next company">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          {/* Bottom Button */}
          <div className="text-center mt-5">
            <Link to="/companies" className="btn btn-luxury px-5 py-3 fs-7 fw-semibold">
              VIEW ALL COMPANIES &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Inspiration Section */}
      <section className="section-padding bg-white">
        <div className="container">
          <SectionTitle 
            title="Find Inspiration for Every Room"
            subtitle="Browse high-end architectural and space layouts curated by our design community."
          />
          
          <div className="row g-4 inspiration-grid">
            {inspirationsData.map((inspire) => (
              <div key={inspire.id} className="col-lg-6 col-md-6">
                <Link 
                  to={`/designs?category=${encodeURIComponent(inspire.category)}`}
                  className="inspiration-item rounded overflow-hidden position-relative d-block text-decoration-none"
                  aria-label={`View ${inspire.category} designs`}
                >
                  <img 
                    src={inspire.image} 
                    alt={`${inspire.category} Design Inspiration`} 
                    className="img-fluid w-100 inspire-img" 
                    loading="lazy"
                  />
                  <div className="inspiration-overlay d-flex align-items-end p-4">
                    <div className="inspiration-details p-3 w-100 d-flex justify-content-between align-items-center">
                      <span className="inspire-category text-serif text-white h5 fw-bold mb-0">
                        {inspire.category}
                      </span>
                      <span className="inspire-view-tag text-uppercase fw-semibold text-accent letter-spacing-wide fs-7">
                        View Space &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Booking CTA Section with Luxury Interior Background */}
      <section className="booking-cta-showcase-section">
        {/* Background Image & Overlay */}
        <div className="booking-cta-bg-wrap">
          <img 
            src={ctaInteriorBg} 
            alt="Luxury Architectural Interior Background" 
            className="booking-cta-bg-img" 
            loading="lazy" 
          />
          <div className="booking-cta-bg-overlay"></div>
        </div>

        <div className="container position-relative z-2 py-5">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-10">
              <div className="booking-cta-glass-card text-center">
                {/* Eyebrow badge */}
                <div className="cta-eyebrow-wrap mb-3">
                  <span className="cta-eyebrow-pill">— START YOUR DESIGN JOURNEY —</span>
                </div>

                {/* Title */}
                <h2 className="display-4 fw-bold text-serif text-white mb-3 cta-main-heading">
                  Ready to Transform <span className="text-accent-gold">Your Space?</span>
                </h2>

                {/* Subtitle */}
                <p className="lead cta-main-subtitle mb-4 mx-auto">
                  Connect with award-winning interior architects and verified Tamil Nadu studios. Receive complimentary 3D spatial concepts, curated material palettes, and transparent project estimates.
                </p>

                {/* Feature Highlights Pills */}
                <div className="cta-features-bar mb-4">
                  <div className="cta-feature-pill">
                    <span className="feature-pill-icon">✨</span>
                    <span>Free Initial 3D Concept</span>
                  </div>
                  <div className="cta-feature-pill">
                    <span className="feature-pill-icon">🛡️</span>
                    <span>100% Verified Studios</span>
                  </div>
                  <div className="cta-feature-pill">
                    <span className="feature-pill-icon">⚡</span>
                    <span>Turnkey Project Execution</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="cta-actions-group d-flex flex-wrap justify-content-center gap-3 mb-4">
                  <Link to="/contact" className="btn btn-luxury-gold px-5 py-3 fs-6">
                    <span>BOOK FREE CONSULTATION</span>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                  <Link to="/designs" className="btn btn-luxury-outline px-4 py-3 fs-6">
                    <span>EXPLORE ALL DESIGNS</span>
                  </Link>
                </div>

                {/* Concierge Hotline Note */}
                <p className="cta-concierge-note mb-0">
                  <span>Direct Studio Helpline: </span>
                  <a href="tel:+914428001122" className="cta-phone-link">+91 (044) 2800 1122</a>
                  <span className="cta-dot">•</span>
                  <span className="text-muted-gold">Chennai & Coimbatore Experience Centers</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
