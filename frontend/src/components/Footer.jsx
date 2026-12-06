import './Footer.css';

/**
 * Footer Component
 * 
 * Features the GrowFree brand name, student-focused tagline,
 * quick navigation links, and copyright info.
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-top">
          {/* Brand & Tagline Column */}
          <div className="footer-brand-col">
            <div className="footer-brand">
              <div className="footer-brand-icon">
                <svg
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
              </div>
              <span className="footer-brand-name">
                Grow<span className="footer-highlight">Free</span>
              </span>
            </div>
            
            {/* Tagline */}
            <p className="footer-tagline">
              Free Learning and Career Development Platform for college students.
              Empowering the next generation of builders, engineers, and creators with zero paywalls.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Platform</h4>
            <ul className="footer-links-list">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#courses" className="footer-link">Free Courses</a></li>
              <li><a href="#roadmaps" className="footer-link">Learning Roadmaps</a></li>
              <li><a href="#resources" className="footer-link">Free Resources</a></li>
              <li><a href="#opportunities" className="footer-link">Career Opportunities</a></li>
            </ul>
          </div>

          {/* Community & Support Column */}
          <div className="footer-links-col">
            <h4 className="footer-col-title">Community</h4>
            <ul className="footer-links-list">
              <li><a href="#features" className="footer-link">About GrowFree</a></li>
              <li><a href="#resources" className="footer-link">Student Perks</a></li>
              <li><a href="#opportunities" className="footer-link">Mentorship & GSoC</a></li>
              <li><a href="#home" className="footer-link">Feedback & Support</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} GrowFree. 100% Free Forever for College Students.
          </p>
          <p className="footer-note">
            Built for learners worldwide · Never stop growing
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
