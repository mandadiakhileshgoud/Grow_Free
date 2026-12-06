import { useState } from 'react';
import './Navbar.css';

/**
 * Navbar Component
 * 
 * Provides top navigation with brand logo, primary navigation links,
 * action button, and a mobile hamburger menu for smaller screens.
 */
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Toggle mobile menu visibility
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prevState) => !prevState);
  };

  // Close menu when a link is clicked
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo & Name */}
        <a href="#home" className="navbar-brand" onClick={handleLinkClick}>
          <div className="brand-icon-wrapper">
            {/* SVG Logo: Graduation Cap & Growth Sprout */}
            <svg
              className="brand-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
            <span className="brand-dot"></span>
          </div>
          <span className="brand-name">
            Grow<span className="brand-highlight">Free</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="navbar-nav desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#home" className="nav-link active">Home</a>
            </li>
            <li className="nav-item">
              <a href="#courses" className="nav-link">Free Courses</a>
            </li>
            <li className="nav-item">
              <a href="#roadmaps" className="nav-link">Learning Roadmaps</a>
            </li>
            <li className="nav-item">
              <a href="#resources" className="nav-link">Free Resources</a>
            </li>
            <li className="nav-item">
              <a href="#opportunities" className="nav-link">Opportunities</a>
            </li>
          </ul>
        </nav>

        {/* Action Button & Mobile Toggle Button */}
        <div className="navbar-actions">
          <a href="#roadmaps" className="nav-cta-btn">
            Get Started
          </a>

          {/* Hamburger Menu Toggle (Visible on Mobile) */}
          <button
            type="button"
            className={`mobile-toggle-btn ${isMobileMenuOpen ? 'open' : ''}`}
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      <div className={`mobile-nav-drawer ${isMobileMenuOpen ? 'is-open' : ''}`}>
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-nav-list">
            <li>
              <a href="#home" className="mobile-nav-link" onClick={handleLinkClick}>
                Home
              </a>
            </li>
            <li>
              <a href="#courses" className="mobile-nav-link" onClick={handleLinkClick}>
                Free Courses
              </a>
            </li>
            <li>
              <a href="#roadmaps" className="mobile-nav-link" onClick={handleLinkClick}>
                Learning Roadmaps
              </a>
            </li>
            <li>
              <a href="#resources" className="mobile-nav-link" onClick={handleLinkClick}>
                Free Resources
              </a>
            </li>
            <li>
              <a href="#opportunities" className="mobile-nav-link" onClick={handleLinkClick}>
                Opportunities
              </a>
            </li>
            <li className="mobile-cta-item">
              <a href="#roadmaps" className="mobile-cta-btn" onClick={handleLinkClick}>
                Explore Learning Free
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
