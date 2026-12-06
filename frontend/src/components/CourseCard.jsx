import './CourseCard.css';

/**
 * CourseCard Component
 * 
 * Renders an individual free course item with thumbnail, category badge,
 * title, description, level/duration metadata, and a direct link to the course.
 */


function CourseCard({ course }) {
  const {
    title,
    description,
    image,
    category,
    courseUrl,
    provider,
    duration,
    level,
  } = course;

  return (
    <article className="course-card">
      {/* Thumbnail Banner */}
      <div className="course-card-image-wrap">
        <img
          src={image || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80'}
          alt={title}
          className="course-card-img"
          loading="lazy"
          onError={(e) => {
            // Fallback image in case the remote URL fails
            e.currentTarget.src = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80';
          }}
        />
        {/* Category Pill Tag */}
        {category && (
          <span className="course-category-tag">{category}</span>
        )}
      </div>

      {/* Card Content Body */}
      <div className="course-card-body">
        {/* Meta Bar: Provider & Duration */}
        <div className="course-meta-row">
          {provider && (
            <span className="course-provider">
              <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
              {provider}
            </span>
          )}

          {duration && (
            <span className="course-duration">
              <svg className="meta-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {duration}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="course-title" title={title}>
          {title}
        </h3>

        {/* Description */}
        <p className="course-description">{description}</p>

        {/* Tags / Level Row */}
        <div className="course-tags-row">
          {level && (
            <span className="course-level-badge">
              <span className="level-dot"></span>
              {level}
            </span>
          )}
          <span className="course-free-pill">100% Free</span>
        </div>
      </div>

      {/* Card Footer with Link */}
      <div className="course-card-footer">
        <a
          href={courseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="course-cta-link"
          aria-label={`Visit course: ${title}`}
        >
          <span>Start Learning Free</span>
          <svg
            className="course-link-icon"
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
  );
}

export default CourseCard;
