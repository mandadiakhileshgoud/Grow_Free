import './PlaceholderView.css';

/**
 * PlaceholderView Component
 * 
 * Provides clean, interactive starter content for dashboard sections
 * (Roadmaps, Resources, Jobs, Internships, Hackathons) until their full backend/catalogs are added.
 */
function PlaceholderView({ tabKey }) {
  const viewData = {
    roadmaps: {
      tag: 'Structured Learning Paths',
      title: 'Career & Tech Roadmaps',
      description: 'Step-by-step visual curricula to guide you from foundational basics to industry-ready project portfolios.',
      cards: [
        {
          id: 'fullstack',
          title: 'Full-Stack Web Development',
          level: 'Beginner to Advanced',
          duration: '6 Months',
          topics: ['HTML/CSS/JS', 'React & Tailwind', 'Node.js & Express', 'PostgreSQL & MongoDB', 'CI/CD & Deployment'],
          status: 'Curated Path'
        },
        {
          id: 'ai-ml',
          title: 'AI & Data Science Roadmap',
          level: 'Intermediate',
          duration: '5 Months',
          topics: ['Python & NumPy', 'Data Analysis with Pandas', 'Machine Learning Foundations', 'Deep Learning & PyTorch', 'LLMs & Prompt Engineering'],
          status: 'Trending'
        },
        {
          id: 'devops',
          title: 'Cloud & DevOps Engineer',
          level: 'Intermediate',
          duration: '4 Months',
          topics: ['Linux & Bash', 'Git & GitHub Actions', 'Docker & Kubernetes', 'AWS Fundamentals', 'Terraform & Monitoring'],
          status: 'High Demand'
        }
      ]
    },
    resources: {
      tag: 'Zero-Cost Toolkits',
      title: 'Free Developer Resources & Tools',
      description: 'Verified free textbooks, interactive coding labs, student perks, and cheat sheets saving you thousands in education costs.',
      cards: [
        {
          id: 'student-packs',
          title: 'GitHub Student Developer Pack',
          level: 'Student Perk',
          duration: 'Free Domain + Cloud Credits',
          topics: ['Free GitHub Copilot', 'DigitalOcean & AWS Credits', 'Free Namecheap Domain', 'Canva Pro for Students'],
          status: 'Must Have'
        },
        {
          id: 'practice-labs',
          title: 'Interactive Practice Labs',
          level: 'Coding Practice',
          duration: 'Hands-on',
          topics: ['LeetCode Free Problems', 'Exercism Code Tracks', 'SQLZoo Interactive Queries', 'HackerRank Problem Solving'],
          status: 'Verified Free'
        },
        {
          id: 'free-books',
          title: 'Open Tech Books & Documentation',
          level: 'Reference Library',
          duration: 'Self-Paced',
          topics: ['Eloquent JavaScript', 'Automate the Boring Stuff', 'Pro Git Book', 'System Design Primer'],
          status: 'Open Source'
        }
      ]
    },
    jobs: {
      tag: 'Career Launchpad',
      title: 'Entry-Level Tech Roles',
      description: 'Handpicked job openings welcoming fresh college graduates and self-taught developers with zero paywalls.',
      cards: [
        {
          id: 'job-1',
          title: 'Junior Frontend Developer (React)',
          level: 'Entry-Level · Full-Time',
          duration: 'Remote / Hybrid',
          topics: ['React & JavaScript', 'Responsive UI Design', 'REST API Integration', 'Git Collaboration'],
          status: 'Actively Hiring'
        },
        {
          id: 'job-2',
          title: 'Associate Software Engineer',
          level: '0-1 Years Experience',
          duration: 'On-site / Hybrid',
          topics: ['Core CS Fundamentals', 'Python or Java', 'Problem Solving & DSA', 'Agile Methodologies'],
          status: 'New Posting'
        },
        {
          id: 'job-3',
          title: 'Junior QA & Automation Tester',
          level: 'Entry-Level',
          duration: 'Remote',
          topics: ['Selenium / Cypress', 'JavaScript & Python', 'Test Case Writing', 'Bug Tracking with Jira'],
          status: 'Verified Role'
        }
      ]
    },
    internships: {
      tag: 'Student Programs',
      title: 'Internships & Mentorship Fellowships',
      description: 'Paid internships, open-source fellowships, and university programs designed specifically for college students.',
      cards: [
        {
          id: 'intern-1',
          title: 'Google Summer of Code (GSoC)',
          level: 'Open Source Fellowship',
          duration: '3 Months · Paid Stipend',
          topics: ['Contributing to Global Open Source', '1-on-1 Mentor Guidance', 'Git & Production Codebases', 'International Recognition'],
          status: 'Annual Program'
        },
        {
          id: 'intern-2',
          title: 'Major League Hacking (MLH) Fellowship',
          level: 'Remote Internship',
          duration: '12 Weeks · Paid Stipend',
          topics: ['Real-World Open Source Projects', 'Global Peer Network', 'Weekly Engineering Mentorship', 'Portfolio Building'],
          status: 'Applications Open'
        },
        {
          id: 'intern-3',
          title: 'Summer Tech Engineering Internships',
          level: 'College Students',
          duration: '8-12 Weeks',
          topics: ['Software Engineering', 'Data Analytics', 'DevOps & Cloud', 'Product Management'],
          status: 'Featured'
        }
      ]
    },
    hackathons: {
      tag: 'Competitions & Grants',
      title: 'Student Hackathons & Coding Contests',
      description: 'Showcase your skills, build real products in 24-48 hours, win prizes, and get recognized by tech recruiters.',
      cards: [
        {
          id: 'hack-1',
          title: 'Global Student Innovation Hackathon',
          level: 'Virtual / Global',
          duration: '48 Hours · $15,000 Prizes',
          topics: ['Web3 & FinTech', 'AI for Social Good', 'HealthTech Solutions', 'Open Innovation'],
          status: 'Registration Open'
        },
        {
          id: 'hack-2',
          title: 'Open Source AI Builder Contest',
          level: 'Online',
          duration: 'Weekend Sprint · $10,000 Prizes',
          topics: ['Open Source LLMs', 'FastAPI & PyTorch', 'Full-Stack Prototypes', 'Recruiter Fast-Track'],
          status: 'Upcoming'
        },
        {
          id: 'hack-3',
          title: 'College Campus Code Challenge',
          level: 'Student Teams',
          duration: '24 Hours · Tech Swag + Prizes',
          topics: ['Algorithms & Data Structures', 'Rapid Frontend Prototyping', 'Teamwork & Pitching', 'Networking with Mentors'],
          status: 'Free Entry'
        }
      ]
    }
  };

  const current = viewData[tabKey] || viewData.roadmaps;

  return (
    <section className="placeholder-view">
      {/* View Header */}
      <div className="placeholder-header">
        <span className="placeholder-badge">{current.tag}</span>
        <h2 className="placeholder-title">{current.title}</h2>
        <p className="placeholder-desc">{current.description}</p>
      </div>

      {/* Cards Grid */}
      <div className="placeholder-grid">
        {current.cards.map((card) => (
          <article key={card.id} className="placeholder-card">
            <div className="card-status-bar">
              <span className="card-status-tag">{card.status}</span>
              <span className="card-level-text">{card.level}</span>
            </div>

            <h3 className="card-heading">{card.title}</h3>
            <div className="card-duration-text">
              <svg className="clock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span>{card.duration}</span>
            </div>

            <div className="card-topics-list">
              {card.topics.map((topic, i) => (
                <span key={i} className="topic-chip">
                  {topic}
                </span>
              ))}
            </div>

            <div className="card-bottom-action">
              <button type="button" className="placeholder-action-btn">
                <span>View Details</span>
                <svg className="action-arrow-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PlaceholderView;
