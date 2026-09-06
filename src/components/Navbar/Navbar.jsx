import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import './Navbar.css';

import logoImg from '../../assets/logo.png';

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
      if (window.scrollY > 15) {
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
    <header className={`custom-header sticky-top ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* 1. InteriorSpace Luxury Logo */}
        <Link 
          className="navbar-brand-custom" 
          to="/" 
          onClick={closeMenu}
          aria-label="InteriorSpace Home"
        >
          <img 
            src={logoImg} 
            alt="InteriorSpace" 
            className="navbar-brand-logo-img" 
          />
        </Link>

        {/* Mobile Hamburger Toggle Button */}
        <button 
          className={`navbar-toggler-custom d-xl-none ${isOpen ? 'open' : ''}`} 
          type="button" 
          onClick={toggleMenu} 
          aria-expanded={isOpen} 
          aria-label="Toggle navigation"
        >
          <span className="toggler-icon top-bar"></span>
          <span className="toggler-icon middle-bar"></span>
          <span className="toggler-icon bottom-bar"></span>
        </button>

        {/* Navigation & Action Wrapper */}
        <div className={`nav-menu-wrapper ${isOpen ? 'show-mobile' : ''}`}>
          {/* Primary Navigation Links */}
          <nav className="nav-links-list">
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/" 
              end 
              onClick={closeMenu}
            >
              Home
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/designs" 
              onClick={closeMenu}
            >
              Designs
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/about" 
              onClick={closeMenu}
            >
              About
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/services" 
              onClick={closeMenu}
            >
              Services
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/designers" 
              onClick={closeMenu}
            >
              Designers
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/companies" 
              onClick={closeMenu}
            >
              Companies
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/materials" 
              onClick={closeMenu}
            >
              Materials
            </NavLink>
            <NavLink 
              className={({ isActive }) => `nav-link-item ${isActive ? 'active-link' : ''}`}
              to="/my-bookings" 
              onClick={closeMenu}
            >
              My Bookings
            </NavLink>
          </nav>

          {/* Right Actions: User Profile, Logout / Login, and Book Consultation CTA */}
          <div className="nav-right-actions">
            {currentUser ? (
              <div className="nav-user-area">
                <Link 
                  to="/profile" 
                  className="nav-user-profile" 
                  onClick={closeMenu}
                  title="View Profile"
                >
                  <span className="user-icon-wrap" aria-hidden="true">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </span>
                  <span className="user-display-name">
                    {currentUser.fullName ? currentUser.fullName.split(' ')[0] : 'Account'}
                  </span>
                </Link>
                <button 
                  type="button" 
                  className="btn-navbar-logout" 
                  onClick={handleLogout}
                  aria-label="Logout"
                >
                  LOGOUT
                </button>
              </div>
            ) : (
              <div className="nav-auth-area">
                <Link to="/login" className="btn-navbar-auth-link" onClick={closeMenu}>
                  Sign In
                </Link>
                <Link to="/register" className="btn-navbar-auth-btn" onClick={closeMenu}>
                  Register
                </Link>
              </div>
            )}
            
            <Link 
              className="btn-book-consultation" 
              to="/contact" 
              onClick={closeMenu}
            >
              BOOK CONSULTATION
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
