import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer-luxury bg-luxury-dark py-5">
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Brand and Description */}
          <div className="col-lg-4 col-md-6">
            <h3 className="text-serif fw-bold mb-3 footer-logo">
              <span className="logo-accent">I</span>nterior<span className="text-white font-weight-light font-heading">Space</span>
            </h3>
            <p className="footer-desc text-muted-light mb-4">
              Discover trusted interior designers, compare leading design companies, explore inspiring spaces, and book your consultation in one place. Your dream space is closer than you think.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="col-lg-2 col-md-6 col-6 ps-lg-5">
            <h5 className="footer-title text-serif mb-3">Navigation</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/designs">Designs</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/designers">Designers</Link></li>
              <li><Link to="/companies">Companies</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="col-lg-3 col-md-6 col-6">
            <h5 className="footer-title text-serif mb-3">Services</h5>
            <ul className="list-unstyled footer-links">
              <li><Link to="/services">Home Interiors</Link></li>
              <li><Link to="/services">Kitchen Design</Link></li>
              <li><Link to="/services">Bedroom Design</Link></li>
              <li><Link to="/services">Office Design</Link></li>
            </ul>
          </div>

          {/* Contact Information & Hours */}
          <div className="col-lg-3 col-md-6">
            <h5 className="footer-title text-serif mb-3">Hours & Support</h5>
            <ul className="list-unstyled footer-info footer-links">
              <li className="text-muted-light mb-2">Mon - Sat: 9:00 AM - 7:00 PM</li>
              <li className="text-muted-light mb-2">Sun: Closed</li>
              <li className="mt-3">
                <a href="mailto:support@interiorspace.com" className="text-accent fw-medium">support@interiorspace.com</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="footer-divider mb-4" />

        {/* Bottom Area */}
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="copyright-text mb-0 text-muted-light">
              &copy; 2026 InteriorSpace. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <ul className="list-inline mb-0 footer-legal-links">
              <li className="list-inline-item me-4">
                <Link to="/privacy">Privacy Policy</Link>
              </li>
              <li className="list-inline-item">
                <Link to="/terms">Terms & Conditions</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
