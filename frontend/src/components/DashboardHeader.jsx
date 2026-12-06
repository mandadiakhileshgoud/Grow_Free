import './DashboardHeader.css';

/**
 * DashboardHeader Component
 * 
 * Sits at the top of the right-side dashboard content area.
 * Displays the mobile hamburger menu toggle, current active view title/breadcrumb,
 * and quick student status badges.
 * 
 * Props:
 * - activeTab: The currently active tab key
 * - onToggleSidebar: Function to toggle sidebar open on mobile devices
 */
function DashboardHeader({ activeTab, onToggleSidebar }) {
  // Map tab IDs to human-readable titles and breadcrumbs
  const tabTitles = {
    home: { title: 'Dashboard Overview', breadcrumb: 'GrowFree / Home' },
    roadmaps: { title: 'Learning Roadmaps', breadcrumb: 'GrowFree / Roadmaps' },
    courses: { title: 'Free Courses Library', breadcrumb: 'GrowFree / Courses' },
    resources: { title: 'Free Resources & Tools', breadcrumb: 'GrowFree / Resources' },
    jobs: { title: 'Entry-Level Tech Jobs', breadcrumb: 'Opportunities / Jobs' },
    internships: { title: 'College Internships', breadcrumb: 'Opportunities / Internships' },
    hackathons: { title: 'Hackathons & Competitions', breadcrumb: 'Opportunities / Hackathons' },
  };

  const currentInfo = tabTitles[activeTab] || {
    title: 'Dashboard',
    breadcrumb: 'GrowFree / Platform',
  };

  return (
    <header className="dashboard-header">
      <div className="header-left">
        {/* Mobile Hamburger Toggle Button */}
        <button
          type="button"
          className="mobile-hamburger-btn"
          onClick={onToggleSidebar}
          aria-label="Open sidebar menu"
        >
          <svg
            className="hamburger-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Page Title & Breadcrumb */}
        <div className="header-titles">
          <span className="header-breadcrumb">{currentInfo.breadcrumb}</span>
          <h1 className="header-page-title">{currentInfo.title}</h1>
        </div>
      </div>

      <div className="header-right">
        {/* Zero Paywall Pill Badge */}
        <div className="header-pill-badge">
          <span className="pill-dot"></span>
          <span>100% Free Forever</span>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
