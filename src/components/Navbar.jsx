import React, { useState, useEffect } from 'react';

export default function Navbar({ currentPage = 'home', onNavigate, onBookCall }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, page, sectionId = null) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page, sectionId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className={`main-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container-custom">
        <div className="d-flex align-items-center justify-content-between">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="d-inline-flex align-items-center text-decoration-none"
          >
            <img
              src="/assets/brand-logo.webp"
              alt="The Amman Constructions"
              className="navbar-brand-logo"
              style={{ maxHeight: '46px', maxWidth: 'calc(100vw - 96px)', width: 'auto' }}
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="d-none d-lg-flex align-items-center gap-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, 'home')}
              className={`nav-link-custom ${currentPage === 'home' ? 'active' : ''}`}
            >
              HOME
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, 'about')}
              className={`nav-link-custom ${currentPage === 'about' ? 'active' : ''}`}
            >
              ABOUT
            </a>
            <a
              href="/services"
              onClick={(e) => handleLinkClick(e, 'services')}
              className={`nav-link-custom ${currentPage === 'services' ? 'active' : ''}`}
            >
              SERVICES
            </a>
            <a
              href="/projects"
              onClick={(e) => handleLinkClick(e, 'projects')}
              className={`nav-link-custom ${currentPage === 'projects' ? 'active' : ''}`}
            >
              PROJECTS
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className={`nav-link-custom ${currentPage === 'contact' ? 'active' : ''}`}
            >
              CONTACT
            </a>
          </nav>

          {/* Desktop Action Button */}
          <div className="d-none d-lg-block">
            <a
              href="tel:+919087654321"
              className="btn-brand-orange btn-brand-pill text-uppercase text-decoration-none"
              style={{ fontSize: '13px', letterSpacing: '0.06em', padding: '11px 26px' }}
            >
              BOOK A CALL
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="btn btn-link text-white d-lg-none p-2 fs-2 text-decoration-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            style={{ color: '#FC3F04' }}
          >
            <i className={`bi ${mobileMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div
            className="d-lg-none mt-3 p-4 rounded-3 shadow-lg"
            style={{
              backgroundColor: 'rgba(20, 24, 31, 0.98)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              animation: 'fadeIn 0.2s ease-in-out',
            }}
          >
            <nav className="d-flex flex-column align-items-center text-center gap-3 mb-4">
              <a
                href="/"
                className={`nav-link-custom ${currentPage === 'home' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'home')}
              >
                HOME
              </a>
              <a
                href="/about"
                className={`nav-link-custom ${currentPage === 'about' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'about')}
              >
                ABOUT
              </a>
              <a
                href="/services"
                className={`nav-link-custom ${currentPage === 'services' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'services')}
              >
                SERVICES
              </a>
              <a
                href="/projects"
                className={`nav-link-custom ${currentPage === 'projects' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'projects')}
              >
                PROJECTS
              </a>
              <a
                href="/contact"
                className={`nav-link-custom ${currentPage === 'contact' ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, 'contact')}
              >
                CONTACT
              </a>
            </nav>
            <a
              href="tel:+919087654321"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-brand-orange btn-brand-pill w-100 text-uppercase text-decoration-none"
              style={{ fontSize: '13px', letterSpacing: '0.06em', padding: '12px 24px' }}
            >
              BOOK A CALL
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
