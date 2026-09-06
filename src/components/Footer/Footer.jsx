import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo.png';
import './Footer.css';

function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="footer-luxury-redesign">
      {/* 1. Top Newsletter & Inspiration Bar */}
      <div className="footer-newsletter-bar">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-6">
              <span className="newsletter-eyebrow">— STAY INSPIRED —</span>
              <h3 className="newsletter-title text-serif">Get Exclusive Architectural Insights & Space Lookbooks</h3>
              <p className="newsletter-subtitle mb-0">Join 15,000+ homeowners across Tamil Nadu receiving curated interior inspiration weekly.</p>
            </div>
            <div className="col-lg-6">
              {subscribed ? (
                <div className="newsletter-success-alert">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Thank you for subscribing! Check your inbox for our latest interior lookbook.</span>
                </div>
              ) : (
                <form className="newsletter-form-wrap" onSubmit={handleSubscribe}>
                  <div className="input-group">
                    <input 
                      type="email" 
                      className="form-control newsletter-input" 
                      placeholder="Enter your email address..." 
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      required
                      aria-label="Email address for interior design newsletter"
                    />
                    <button className="btn btn-newsletter-submit" type="submit" aria-label="Subscribe">
                      <span>SUBSCRIBE</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Grid (5 Columns) */}
      <div className="container footer-main-content py-5">
        <div className="row g-4 g-lg-5">
          {/* Column 1: Brand Info & Socials */}
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand-wrap mb-4">
              <Link to="/" className="footer-logo-badge" aria-label="InteriorSpace Home">
                <img 
                  src={logoImg} 
                  alt="InteriorSpace - Spaces For A Better You" 
                  className="footer-brand-logo-img" 
                />
              </Link>
            </div>
            <p className="footer-about-text mb-4">
              InteriorSpace is Tamil Nadu’s premier luxury interior design network. We connect homeowners with verified interior architects, master designers, and leading studios across Chennai, Coimbatore, Madurai, and Tiruchirappalli.
            </p>
            <div className="footer-trust-pill mb-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f3c278" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
              <span>100% Verified Design Partners & Pricing Guarantee</span>
            </div>
            {/* Social Icons */}
            <div className="footer-social-row">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Pinterest">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 12a4 4 0 1 1 8 0 4 4 0 0 1-8 0z"></path>
                  <path d="M10.5 5.5A7 7 0 0 0 5 12c0 2.5 1.2 4.7 3.1 5.9-.1-.5-.2-1.3 0-1.8l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.8-2.5.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.5-.2 1.1.6 2 1.7 2 2 0 3.6-2.1 3.6-5.2 0-2.7-2-4.6-4.8-4.6-3.3 0-5.2 2.5-5.2 5 0 1 .4 2.1.9 2.7.1.1.1.2.1.3l-.3 1.4c0 .2-.2.3-.4.2-1.4-.6-2.2-2.6-2.2-4.2 0-3.4 2.5-6.6 7.2-6.6 3.8 0 6.8 2.7 6.8 6.4 0 3.8-2.4 6.8-5.7 6.8-1.1 0-2.2-.6-2.5-1.3l-.7 2.7c-.3 1-1 2.3-1.5 3.1 1.1.3 2.2.5 3.4.5 5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12c0 3.2 1.5 6 3.8 7.8"></path>
                </svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="LinkedIn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="YouTube">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="col-lg-2 col-md-3 col-6">
            <h4 className="footer-col-heading">Explore</h4>
            <ul className="footer-nav-list">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/designs">Curated Designs</Link></li>
              <li><Link to="/designers">Master Designers</Link></li>
              <li><Link to="/companies">Interior Companies</Link></li>
              <li><Link to="/materials">Premium Materials</Link></li>
              <li><Link to="/about">About Studio</Link></li>
              <li><Link to="/contact">Book Consultation</Link></li>
            </ul>
          </div>

          {/* Column 3: Design Specializations */}
          <div className="col-lg-3 col-md-3 col-6">
            <h4 className="footer-col-heading">Specializations</h4>
            <ul className="footer-nav-list">
              <li><Link to="/services">Luxury Residential Interiors</Link></li>
              <li><Link to="/services">Modular Kitchen Architecture</Link></li>
              <li><Link to="/services">Master Bedroom Sanctuaries</Link></li>
              <li><Link to="/services">Corporate & Office Spaces</Link></li>
              <li><Link to="/services">Bespoke Millwork & Joinery</Link></li>
              <li><Link to="/services">Heritage Dravidian Fusion</Link></li>
              <li><Link to="/services">Turnkey Project Execution</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div className="col-lg-3 col-md-6">
            <h4 className="footer-col-heading">Studio Concierge</h4>
            <div className="footer-concierge-block">
              <div className="concierge-item mb-3">
                <span className="concierge-icon" aria-hidden="true">📍</span>
                <div>
                  <strong className="d-block text-white">Experience Centers</strong>
                  <span className="text-muted-light">Anna Nagar, Chennai • RS Puram, Coimbatore</span>
                </div>
              </div>
              <div className="concierge-item mb-3">
                <span className="concierge-icon" aria-hidden="true">📞</span>
                <div>
                  <strong className="d-block text-white">Toll-Free Helpline</strong>
                  <a href="tel:+914428001122" className="footer-contact-link">+91 (044) 2800 1122</a>
                </div>
              </div>
              <div className="concierge-item mb-3">
                <span className="concierge-icon" aria-hidden="true">✉️</span>
                <div>
                  <strong className="d-block text-white">Direct Inquiries</strong>
                  <a href="mailto:concierge@interiorspace.in" className="footer-contact-link">concierge@interiorspace.in</a>
                </div>
              </div>
              <div className="concierge-item">
                <span className="concierge-icon" aria-hidden="true">🕒</span>
                <div>
                  <strong className="d-block text-white">Consultation Hours</strong>
                  <span className="text-muted-light">Mon – Sat: 9:00 AM – 8:00 PM (IST)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Bottom Legal & Copyright Bar */}
      <div className="footer-bottom-bar">
        <div className="container">
          <div className="row align-items-center g-3">
            <div className="col-md-6 text-center text-md-start">
              <p className="footer-copyright-text mb-0">
                &copy; 2026 <strong>InteriorSpace™</strong> Technologies Pvt. Ltd. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 text-center text-md-end">
              <ul className="footer-legal-row mb-0">
                <li><Link to="/privacy">Privacy Policy</Link></li>
                <li><span className="legal-sep">•</span></li>
                <li><Link to="/terms">Terms of Service</Link></li>
                <li><span className="legal-sep">•</span></li>
                <li><Link to="/contact">Support & FAQs</Link></li>
                <li><span className="legal-sep">•</span></li>
                <li><Link to="/about">Tamil Nadu Studios</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

