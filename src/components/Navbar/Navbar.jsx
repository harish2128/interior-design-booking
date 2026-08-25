import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem('interiorspace_current_user');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // Monitor scroll height to apply sticky background transitions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleAuthChange = () => {
      try {
        const raw = localStorage.getItem('interiorspace_current_user');
        setCurrentUser(raw ? JSON.parse(raw) : null);
      } catch {
        setCurrentUser(null);
      }
    };

    window.addEventListener('auth_change', handleAuthChange);
    window.addEventListener('storage', handleAuthChange);
    return () => {
      window.removeEventListener('auth_change', handleAuthChange);
      window.removeEventListener('storage', handleAuthChange);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const handleLogout = () => {
    localStorage.removeItem('interiorspace_current_user');
    window.dispatchEvent(new Event('auth_change'));
    closeMenu();
  };

  return (
    <nav className={`navbar navbar-expand-lg sticky-top custom-navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container py-2">
        <Link 
          className="navbar-brand text-serif fw-bold text-main d-flex align-items-center" 
          to="/" 
          onClick={closeMenu}
          aria-label="InteriorSpace Home"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            className="logo-icon me-2"
            aria-hidden="true"
            style={{ flexShrink: 0 }}
          >
            {/* 'I' Wall Panel - Deep Forest Green */}
            <rect x="5" y="6" width="4.5" height="24" rx="1.5" fill="#35594A" />

            {/* 'S' Top Section - Warm Terracotta */}
            {/* Top horizontal wall */}
            <rect x="12" y="6" width="18" height="4.5" rx="1.5" fill="#C96F4A" />
            {/* Right vertical divider */}
            <rect x="25.5" y="10" width="4.5" height="9" rx="1.5" fill="#C96F4A" />
            {/* Middle horizontal wall */}
            <rect x="15" y="15.5" width="15" height="4.5" rx="1.5" fill="#C96F4A" />

            {/* 'S' Bottom Section - Muted Gold */}
            {/* Left vertical divider */}
            <rect x="12" y="19.5" width="4.5" height="7.5" rx="1.5" fill="#C19A5B" />
            {/* Bottom horizontal wall */}
            <rect x="12" y="25.5" width="18" height="4.5" rx="1.5" fill="#C19A5B" />
          </svg>
          <span className="logo-text-main">Interior</span>
          <span className="logo-text-sub">Space</span>
        </Link>

        <button 
          className={`navbar-toggler border-0 ${isOpen ? 'open' : ''}`} 
          type="button" 
          onClick={toggleMenu} 
          aria-expanded={isOpen} 
          aria-label="Toggle navigation"
        >
          <span className="toggler-icon top-bar"></span>
          <span className="toggler-icon middle-bar"></span>
          <span className="toggler-icon bottom-bar"></span>
        </button>

        <div className={`collapse navbar-collapse justify-content-between ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center">
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/" 
                end 
                onClick={closeMenu}
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/designs" 
                onClick={closeMenu}
              >
                Designs
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/about" 
                onClick={closeMenu}
              >
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/services" 
                onClick={closeMenu}
              >
                Services
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/designers" 
                onClick={closeMenu}
              >
                Designers
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/companies" 
                onClick={closeMenu}
              >
                Companies
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/materials" 
                onClick={closeMenu}
              >
                Materials
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/my-bookings" 
                onClick={closeMenu}
              >
                My Bookings
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                to="/contact" 
                onClick={closeMenu}
              >
                Book
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center justify-content-center gap-3 pt-3 pt-lg-0 flex-wrap">
            {currentUser ? (
              <div className="d-flex align-items-center gap-3">
                <Link to="/profile" className="nav-auth-user d-flex align-items-center text-main text-serif fw-bold text-decoration-none" onClick={closeMenu} style={{ letterSpacing: '0.02em' }}>
                  👤 {currentUser.fullName.split(' ')[0]}
                </Link>
                <Link to="/" className="btn-navbar-logout text-muted fs-8 text-uppercase fw-bold text-decoration-none" onClick={handleLogout}>
                  Logout
                </Link>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-3">
                <Link to="/login" className="btn-navbar-login text-main fs-8 text-uppercase fw-bold text-decoration-none" onClick={closeMenu}>
                  Sign In
                </Link>
                <Link to="/register" className="btn btn-navbar btn-navbar-outline py-2 px-3 fs-8 text-uppercase fw-bold text-decoration-none" onClick={closeMenu} style={{ border: '1px solid rgba(181, 138, 85, 0.25)', color: 'var(--text-main)', borderRadius: '4px' }}>
                  Create Account
                </Link>
              </div>
            )}
            <Link className="btn btn-navbar btn-luxury" to="/contact" onClick={closeMenu}>
              Book Consultation
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
