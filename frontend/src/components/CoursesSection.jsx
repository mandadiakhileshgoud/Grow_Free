import { useState, useMemo } from 'react';
import { courseCategories } from '../data/coursesCatalogData';
import './CoursesSection.css';

/**
 * CoursesSection Component
 * 
 * Implements a 3-level interactive learning journey:
 * - Level 1: Categories (Frontend, Backend, Soft Skills, AI & Data Science, DSA, Data Analytics)
 * - Level 2: Technologies under a category (e.g., HTML, CSS, JavaScript, React.js under Frontend)
 * - Level 3: Individual Courses for a technology (with direct YouTube links)
 */
function CoursesSection() {
  // Navigation state
  const [level, setLevel] = useState(1); // 1 = Categories, 2 = Technologies, 3 = Courses
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedTechnology, setSelectedTechnology] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // --------------------------------------------------------------------------
  // Navigation Handlers
  // --------------------------------------------------------------------------

  // Go to Level 2 (Technologies)
  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setSelectedTechnology(null);
    setLevel(2);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Go to Level 3 (Courses)
  const handleSelectTechnology = (tech) => {
    setSelectedTechnology(tech);
    setLevel(3);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Go back to Level 1
  const handleBackToCategories = () => {
    setLevel(1);
    setSelectedCategory(null);
    setSelectedTechnology(null);
    setSearchQuery('');
  };

  // Go back to Level 2
  const handleBackToTechnologies = () => {
    setLevel(2);
    setSelectedTechnology(null);
    setSearchQuery('');
  };

  // --------------------------------------------------------------------------
  // Filtered Data based on Level and Search Query
  // --------------------------------------------------------------------------

  // Level 1: Filter Categories
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return courseCategories;
    const q = searchQuery.toLowerCase();
    return courseCategories.filter((cat) => {
      const matchTitle = cat.title.toLowerCase().includes(q);
      const matchDesc = cat.description.toLowerCase().includes(q);
      const matchTech = cat.technologies.some((t) => t.name.toLowerCase().includes(q));
      return matchTitle || matchDesc || matchTech;
    });
  }, [searchQuery]);

  // Level 2: Filter Technologies
  const filteredTechnologies = useMemo(() => {
    if (!selectedCategory) return [];
    if (!searchQuery.trim()) return selectedCategory.technologies;
    const q = searchQuery.toLowerCase();
    return selectedCategory.technologies.filter(
      (tech) =>
        tech.name.toLowerCase().includes(q) ||
        tech.description.toLowerCase().includes(q) ||
        tech.level.toLowerCase().includes(q)
    );
  }, [selectedCategory, searchQuery]);

  // Level 3: Filter Courses
  const filteredCourses = useMemo(() => {
    if (!selectedTechnology) return [];
    if (!searchQuery.trim()) return selectedTechnology.courses;
    const q = searchQuery.toLowerCase();
    return selectedTechnology.courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.provider.toLowerCase().includes(q)
    );
  }, [selectedTechnology, searchQuery]);

  // --------------------------------------------------------------------------
  // Renderers
  // --------------------------------------------------------------------------

  return (
    <section className="courses-interactive-section" id="courses">
      <div className="courses-container">
        {/* Top Control Bar: Breadcrumbs (Left) + Search Bar (Right) */}
        <div className="courses-topbar">
          {/* Breadcrumb Navigation */}
          <nav className="courses-breadcrumbs" aria-label="Course hierarchy">
            <button
              type="button"
              className={`breadcrumb-item ${level === 1 ? 'active' : ''}`}
              onClick={handleBackToCategories}
            >
              <svg className="breadcrumb-home-icon" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
              <span>Free Courses</span>
            </button>

            {level >= 2 && selectedCategory && (
              <>
                <span className="breadcrumb-separator">/</span>
                <button
                  type="button"
                  className={`breadcrumb-item ${level === 2 ? 'active' : ''}`}
                  onClick={handleBackToTechnologies}
                >
                  {selectedCategory.title}
                </button>
              </>
            )}

            {level === 3 && selectedTechnology && (
              <>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-item active">
                  {selectedTechnology.name}
                </span>
              </>
            )}
          </nav>

          {/* Top-Right Search Bar */}
          <div className="courses-search-wrapper">
            <svg
              className="courses-search-icon"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
                clipRule="evenodd"
              />
            </svg>
            <input
              type="text"
              placeholder={
                level === 1
                  ? 'Search categories or skills...'
                  : level === 2
                  ? `Search in ${selectedCategory?.title}...`
                  : `Search courses in ${selectedTechnology?.name}...`
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="courses-search-input"
              aria-label="Search courses"
            />
            {searchQuery && (
              <button
                type="button"
                className="courses-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* ==================================================================
            LEVEL 1: CATEGORIES VIEW
            ================================================================== */}
        {level === 1 && (
          <div className="level-view level-1-categories">
            <div className="section-intro">
              <span className="section-pill">Level 1 · Domains</span>
              <h2 className="section-headline">Explore Course Categories</h2>
              <p className="section-subtext">
                Select a field below to discover structured technologies, fundamental tools, and handpicked free courses.
              </p>
            </div>

            {filteredCategories.length > 0 ? (
              <div className="categories-grid">
                {filteredCategories.map((category) => (
                  <article
                    key={category.id}
                    className="category-card"
                    onClick={() => handleSelectCategory(category)}
                  >
                    <div className="category-image-wrapper">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="category-img"
                        loading="lazy"
                      />
                      <span className="category-count-badge">
                        {category.technologies.length} Technologies
                      </span>
                    </div>

                    <div className="category-content">
                      <h3 className="category-title">{category.title}</h3>
                      <p className="category-description">{category.description}</p>
                      
                      <div className="category-footer">
                        <span className="category-action-btn">
                          <span>Explore Technologies</span>
                          <svg className="action-arrow" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-search-state">
                <div className="empty-search-icon">🔍</div>
                <h3>No categories found</h3>
                <p>We couldn't find any category matching "{searchQuery}".</p>
                <button
                  type="button"
                  className="btn-clear-filter"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================
            LEVEL 2: TECHNOLOGIES VIEW
            ================================================================== */}
        {level === 2 && selectedCategory && (
          <div className="level-view level-2-technologies">
            {/* Header with Back Navigation */}
            <div className="level-header-bar">
              <button
                type="button"
                className="btn-back-nav"
                onClick={handleBackToCategories}
              >
                <svg className="back-arrow-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                <span>Back to All Categories</span>
              </button>

              <div className="level-title-block">
                <span className="section-pill">Level 2 · Technologies</span>
                <h2 className="section-headline">{selectedCategory.title}</h2>
                <p className="section-subtext">
                  Choose a technology or tool below to view its curated free video courses and learning materials.
                </p>
              </div>
            </div>

            {filteredTechnologies.length > 0 ? (
              <div className="technologies-grid">
                {filteredTechnologies.map((tech) => (
                  <article
                    key={tech.id}
                    className="tech-card"
                    onClick={() => handleSelectTechnology(tech)}
                  >
                    <div className="tech-image-wrapper">
                      <img
                        src={tech.image}
                        alt={tech.name}
                        className="tech-img"
                        loading="lazy"
                      />
                      <span className="tech-level-pill">{tech.level}</span>
                    </div>

                    <div className="tech-card-body">
                      <h3 className="tech-name">{tech.name}</h3>
                      <p className="tech-description">{tech.description}</p>

                      <div className="tech-card-footer">
                        <span className="tech-course-count">
                          {tech.courses?.length || 0} Free Courses Available
                        </span>
                        <button
                          type="button"
                          className="btn-tech-explore"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectTechnology(tech);
                          }}
                        >
                          <span>Explore</span>
                          <svg className="action-arrow" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-search-state">
                <div className="empty-search-icon">🔍</div>
                <h3>No technologies found</h3>
                <p>No technologies in {selectedCategory.title} match "{searchQuery}".</p>
                <button
                  type="button"
                  className="btn-clear-filter"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        )}

        {/* ==================================================================
            LEVEL 3: COURSES VIEW (YOUTUBE COURSES)
            ================================================================== */}
        {level === 3 && selectedTechnology && selectedCategory && (
          <div className="level-view level-3-courses">
            {/* Header with Back Navigation */}
            <div className="level-header-bar">
              <button
                type="button"
                className="btn-back-nav"
                onClick={handleBackToTechnologies}
              >
                <svg className="back-arrow-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
                <span>Back to {selectedCategory.title}</span>
              </button>

              <div className="level-title-block">
                <div className="level-tag-row">
                  <span className="section-pill">Level 3 · Curated Courses</span>
                  <span className="tech-badge-active">{selectedTechnology.name}</span>
                </div>
                <h2 className="section-headline">
                  Free {selectedTechnology.name} Video Courses
                </h2>
                <p className="section-subtext">
                  Handpicked YouTube tutorials and crash courses. Click "Start Learning" to jump right into the video.
                </p>
              </div>
            </div>

            {filteredCourses.length > 0 ? (
              <div className="courses-grid-level3">
                {filteredCourses.map((course) => (
                  <article key={course.id} className="course-yt-card">
                    {/* Thumbnail with YouTube Play Badge */}
                    <div className="course-thumb-wrap">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="course-thumb-img"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src =
                            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80';
                        }}
                      />
                      <div className="thumb-overlay-badge">
                        <svg className="yt-badge-icon" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                        <span>YouTube</span>
                      </div>
                    </div>

                    {/* Course Body */}
                    <div className="course-card-content">
                      {/* Provider & Badges row */}
                      <div className="course-header-row">
                        <span className="course-provider-name">
                          {course.provider}
                        </span>
                        <div className="course-badges-group">
                          <span className="badge-free">100% Free</span>
                          <span className="badge-level">{course.level}</span>
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="course-card-title" title={course.title}>
                        {course.title}
                      </h3>

                      {/* Description */}
                      <p className="course-card-description">
                        {course.description}
                      </p>

                      {/* Card Footer: Start Learning Button */}
                      <div className="course-card-action">
                        <a
                          href={course.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-start-learning"
                          aria-label={`Start learning ${course.title} on YouTube`}
                        >
                          <svg className="play-icon" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3" />
                          </svg>
                          <span>Start Learning</span>
                          <svg className="external-link-arrow" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z" clipRule="evenodd" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-search-state">
                <div className="empty-search-icon">🔍</div>
                <h3>No courses found</h3>
                <p>No courses match your search for "{searchQuery}".</p>
                <button
                  type="button"
                  className="btn-clear-filter"
                  onClick={() => setSearchQuery('')}
                >
                  Clear Search
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default CoursesSection;
