import { useState } from 'react';
import './Sidebar.css';

/**
 * Sidebar Component
 * 
 * Provides a fixed, dark navy dashboard sidebar for GrowFree navigation.
 * 
 * Props:
 * - activeTab (string): The currently selected tab identifier
 *   ('home' | 'roadmaps' | 'courses' | 'resources' | 'jobs' | 'internships' | 'hackathons')
 * - onTabChange (function): Callback invoked with the selected tab name when a menu item is clicked
 * - isOpen (boolean, optional): Controls visibility on mobile screens (defaults to false)
 * - onClose (function, optional): Callback to close the sidebar on mobile when an item or backdrop is clicked
 */
function Sidebar({ activeTab = 'home', onTabChange, isOpen = false, onClose }) {
  // Check if any opportunity sub-item is currently active
  const isOpportunityActive = ['jobs', 'internships', 'hackathons'].includes(activeTab);

  // State to manage expanding/collapsing the Opportunities dropdown
  const [isOpportunitiesOpen, setIsOpportunitiesOpen] = useState(true);

  // Handler for menu clicks
  const handleItemClick = (tabName) => {
    if (onTabChange) {
      onTabChange(tabName);
    }
    // On mobile, close sidebar after selecting an item
    if (onClose) {
      onClose();
    }
  };

  // Toggle Opportunities dropdown without switching tab immediately
  const handleToggleOpportunities = (e) => {
    e.stopPropagation();
    setIsOpportunitiesOpen((prev) => !prev);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay (only visible on small screens when open) */}
      {isOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`dashboard-sidebar ${isOpen ? 'mobile-open' : ''}`}>
        {/* Top Branding Section */}
        <div className="sidebar-brand">
          <div className="brand-logo-wrap">
            {/* SVG Logo: Graduation Cap & Growth Sprout */}
            <svg
              className="brand-logo-icon"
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
            <span className="brand-glow-dot" />
          </div>
          <div className="brand-text-wrap">
            <span className="brand-title">
              Grow<span className="brand-title-accent">Free</span>
            </span>
            <span className="brand-badge">Learning Hub</span>
          </div>

          {/* Mobile Close Button */}
          {onClose && (
            <button
              type="button"
              className="sidebar-mobile-close"
              onClick={onClose}
              aria-label="Close sidebar"
            >
              ✕
            </button>
          )}
        </div>

        {/* Navigation Menu List */}
        <nav className="sidebar-nav" aria-label="Dashboard Sidebar">
          <div className="nav-section-label">MAIN MENU</div>

          <ul className="sidebar-menu">
            {/* 1. Home */}
            <li className="menu-item">
              <button
                type="button"
                className={`menu-button ${activeTab === 'home' ? 'active' : ''}`}
                onClick={() => handleItemClick('home')}
              >
                <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
                <span className="menu-label">Home</span>
              </button>
            </li>

            {/* 2. Learning Roadmaps */}
            <li className="menu-item">
              <button
                type="button"
                className={`menu-button ${activeTab === 'roadmaps' ? 'active' : ''}`}
                onClick={() => handleItemClick('roadmaps')}
              >
                <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                  <line x1="8" y1="2" x2="8" y2="18" />
                  <line x1="16" y1="6" x2="16" y2="22" />
                </svg>
                <span className="menu-label">Learning Roadmaps</span>
              </button>
            </li>

            {/* 3. Free Courses */}
            <li className="menu-item">
              <button
                type="button"
                className={`menu-button ${activeTab === 'courses' ? 'active' : ''}`}
                onClick={() => handleItemClick('courses')}
              >
                <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                <span className="menu-label">Free Courses</span>
                <span className="menu-pill-count">Free</span>
              </button>
            </li>

            {/* 4. Free Resources */}
            <li className="menu-item">
              <button
                type="button"
                className={`menu-button ${activeTab === 'resources' ? 'active' : ''}`}
                onClick={() => handleItemClick('resources')}
              >
                <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                <span className="menu-label">Free Resources</span>
              </button>
            </li>

            {/* 5. Opportunities (Dropdown Group) */}
            <li className={`menu-item menu-dropdown ${isOpportunityActive ? 'has-active-child' : ''}`}>
              <button
                type="button"
                className={`menu-button dropdown-toggle ${isOpportunityActive ? 'child-active' : ''}`}
                onClick={handleToggleOpportunities}
                aria-expanded={isOpportunitiesOpen}
              >
                <div className="menu-button-left">
                  <svg className="menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                  <span className="menu-label">Opportunities</span>
                </div>

                {/* Dropdown Chevron Indicator */}
                <svg
                  className={`chevron-icon ${isOpportunitiesOpen ? 'rotated' : ''}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>

              {/* Sub-menu Items */}
              {isOpportunitiesOpen && (
                <ul className="sub-menu">
                  {/* Jobs */}
                  <li className="sub-menu-item">
                    <button
                      type="button"
                      className={`sub-menu-button ${activeTab === 'jobs' ? 'active' : ''}`}
                      onClick={() => handleItemClick('jobs')}
                    >
                      <span className="sub-menu-bullet" />
                      <span className="sub-menu-label">Jobs</span>
                    </button>
                  </li>

                  {/* Internships */}
                  <li className="sub-menu-item">
                    <button
                      type="button"
                      className={`sub-menu-button ${activeTab === 'internships' ? 'active' : ''}`}
                      onClick={() => handleItemClick('internships')}
                    >
                      <span className="sub-menu-bullet" />
                      <span className="sub-menu-label">Internships</span>
                    </button>
                  </li>

                  {/* Hackathons */}
                  <li className="sub-menu-item">
                    <button
                      type="button"
                      className={`sub-menu-button ${activeTab === 'hackathons' ? 'active' : ''}`}
                      onClick={() => handleItemClick('hackathons')}
                    >
                      <span className="sub-menu-bullet" />
                      <span className="sub-menu-label">Hackathons</span>
                    </button>
                  </li>
                </ul>
              )}
            </li>
          </ul>
        </nav>

        {/* Sidebar Footer Info */}
        <div className="sidebar-footer">
          <div className="student-badge-card">
            <span className="badge-sparkle-icon">✨</span>
            <div className="badge-details">
              <span className="badge-heading">100% Free Access</span>
              <span className="badge-subtext">No subscriptions ever</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
