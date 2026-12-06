import './FeatureCards.css';

/**
 * FeatureCards Component
 * 
 * Displays the 3 core pillars of GrowFree:
 * 1. Learning Roadmaps
 * 2. Free Resources
 * 3. Career Opportunities
 */
function FeatureCards() {
  const features = [
    {
      id: 'roadmaps',
      badge: 'Step-by-Step Paths',
      badgeColor: 'green',
      title: 'Learning Roadmaps',
      description:
        'Structured, visual curriculum paths designed for college students. Go from beginner fundamentals to advanced real-world projects without feeling overwhelmed.',
      highlights: [
        'Full-Stack Web Development',
        'Data Science & Artificial Intelligence',
        'Mobile Development & Cloud DevOps',
      ],
      actionText: 'Explore Roadmaps',
      actionHref: '#roadmaps',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
          <line x1="8" y1="2" x2="8" y2="18" />
          <line x1="16" y1="6" x2="16" y2="22" />
        </svg>
      ),
    },
    {
      id: 'resources',
      badge: 'Zero-Cost Library',
      badgeColor: 'indigo',
      title: 'Free Resources',
      description:
        'A verified collection of top-tier free textbooks, open university lectures, cheatsheets, and student developer pack benefits—saving you thousands in course fees.',
      highlights: [
        'Verified Free Video Courses & Tutorials',
        'Interactive Practice Labs & Cheatsheets',
        'Free Certifications & Student Toolkits',
      ],
      actionText: 'Access Free Resources',
      actionHref: '#resources',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          <line x1="10" y1="6" x2="16" y2="6" />
          <line x1="10" y1="10" x2="16" y2="10" />
        </svg>
      ),
    },
    {
      id: 'opportunities',
      badge: 'Career Launchpad',
      badgeColor: 'cyan',
      title: 'Career Opportunities',
      description:
        'Bridge the gap between college and your first job. Find student-friendly tech internships, open-source mentorship programs (like GSoC), and high-impact hackathons.',
      highlights: [
        'College Internships & Early Career Roles',
        'Open Source Mentorships & Fellowships',
        'Student Hackathons, Grants & Competitions',
      ],
      actionText: 'Find Opportunities',
      actionHref: '#opportunities',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
  ];

  return (
    <section className="features-section" id="features">
      <div className="container">
        {/* Section Header */}
        <div className="features-header">
          <span className="features-subheading">Core Pillars</span>
          <h2 className="features-title">
            Everything You Need To Build Your Career
          </h2>
          <p className="features-subtitle">
            Curated specifically for students. Zero paywalls, zero subscriptions—just pure, high-impact learning.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="features-grid">
          {features.map((feature) => (
            <article key={feature.id} className="feature-card" id={feature.id}>
              {/* Card Top / Header */}
              <div className="card-top">
                <div className={`card-icon-container ${feature.badgeColor}`}>
                  {feature.icon}
                </div>
                <span className={`card-badge ${feature.badgeColor}`}>
                  {feature.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="card-title">{feature.title}</h3>
              <p className="card-description">{feature.description}</p>

              {/* Highlight Bullets */}
              <ul className="card-highlights">
                {feature.highlights.map((item, idx) => (
                  <li key={idx} className="highlight-row">
                    <span className="check-icon" aria-hidden="true">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Action Link Button */}
              <div className="card-footer">
                <a href={feature.actionHref} className="card-action-link">
                  <span>{feature.actionText}</span>
                  <svg
                    className="action-arrow"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeatureCards;
