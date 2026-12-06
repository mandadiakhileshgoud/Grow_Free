import { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import Hero from './components/Hero';
import FeatureCards from './components/FeatureCards';
import CoursesSection from './components/CoursesSection';
import PlaceholderView from './components/PlaceholderView';
import Footer from './components/Footer';
import './App.css';

/**
 * App Component
 * 
 * Main shell for the GrowFree Dashboard.
 * Integrates:
 * 1. Fixed dark navy Sidebar (left)
 * 2. Dynamic top DashboardHeader (right)
 * 3. Dynamic content switcher matching activeTab ('home' | 'roadmaps' | 'courses' | 'resources' | 'jobs' | 'internships' | 'hackathons')
 * 4. Global Footer
 */
function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Tab change handler that automatically resets scroll to top
  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper function to render the appropriate view based on activeTab
  const renderCurrentView = () => {
    switch (activeTab) {
      case 'home':
        return (
          <>
            {/* Overview Hero Banner */}
            <Hero />
            {/* Platform Feature Pillars */}
            <FeatureCards />
          </>
        );

      case 'courses':
        return <CoursesSection />;

      case 'roadmaps':
      case 'resources':
      case 'jobs':
      case 'internships':
      case 'hackathons':
        return <PlaceholderView tabKey={activeTab} />;

      default:
        return (
          <>
            <Hero />
            <FeatureCards />
          </>
        );
    }
  };

  return (
    <div className="dashboard-app">
      {/* 1. Fixed Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* 2. Right-side Content Area */}
      <div className="dashboard-main-area">
        {/* Top Header Bar */}
        <DashboardHeader
          activeTab={activeTab}
          onToggleSidebar={() => setIsMobileSidebarOpen((prev) => !prev)}
        />

        {/* Dynamic Main Body */}
        <main className="dashboard-content">
          {renderCurrentView()}
        </main>

        {/* Bottom Platform Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default App;
