import './Hero.css';

/**
 * Hero Component
 * 
 * Features the main value proposition of GrowFree with a compelling headline,
 * supportive description, prominent call-to-action button, and student benefit metrics.
 */
function Hero() {
  return (
    <section className="hero-section" id="home">
      {/* Background ambient lighting effects */}
      <div className="hero-glow-green" aria-hidden="true"></div>
      <div className="hero-glow-indigo" aria-hidden="true"></div>

      <div className="container hero-container">
        {/* Top Announcement Badge */}
        <div className="hero-badge">
          <span className="badge-sparkle">✨</span>
          <span className="badge-text">100% Free Learning & Career Launchpad</span>
          <span className="badge-pill">Zero Paywalls</span>
        </div>

        {/* Main Hero Heading */}
        <h1 className="hero-heading">
          Learn for Free.{' '}
          <span className="hero-heading-gradient">Grow Your Future.</span>
        </h1>

        {/* Short Supportive Description */}
        <p className="hero-description">
          A dedicated, zero-cost learning platform for college students. Master high-demand
          tech skills with step-by-step roadmaps, handpicked open resources, and real career
          opportunities to bridge the gap from student to industry professional.
        </p>

        {/* Prominent Call to Action Buttons */}
        <div className="hero-actions">
          <a href="#roadmaps" className="btn-primary-prominent">
            <span>Explore Learning</span>
            <svg
              className="btn-arrow-icon"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </a>

          <a href="#resources" className="btn-secondary-outline">
            Browse Free Resources
          </a>
        </div>

        {/* Platform Highlights / Stats Bar */}
        <div className="hero-highlights">
          <div className="highlight-item">
            <div className="highlight-icon-box green">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
            </div>
            <div>
              <div className="highlight-title">$0 Cost Always</div>
              <div className="highlight-subtitle">Never pay for learning paths</div>
            </div>
          </div>

          <div className="highlight-divider" aria-hidden="true"></div>

          <div className="highlight-item">
            <div className="highlight-icon-box indigo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div>
              <div className="highlight-title">Curated Quality</div>
              <div className="highlight-subtitle">Verified beginner-friendly guides</div>
            </div>
          </div>

          <div className="highlight-divider" aria-hidden="true"></div>

          <div className="highlight-item">
            <div className="highlight-icon-box cyan">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <div className="highlight-title">Career Ready</div>
              <div className="highlight-subtitle">Internships & student programs</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
