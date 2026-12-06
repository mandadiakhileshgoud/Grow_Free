/**
 * GrowFree - Free Courses Data
 * 
 * You can easily add, edit, or remove courses here.
 * Every course added to this array will automatically render as a course card in the UI.
 * 
 * Course Object Schema:
 * - id: Unique number or string
 * - title: Course title
 * - description: Brief summary of what the student will learn
 * - image: URL to a thumbnail image (Unsplash or direct image URL)
 * - category: Category tag (e.g. 'Web Development', 'AI & Machine Learning', 'Computer Science', 'Cloud & DevOps')
 * - courseUrl: Direct link to access the free course
 * - provider: Name of the platform or creator (e.g. 'Harvard / edX', 'freeCodeCamp', 'MIT OpenCourseWare')
 * - duration: Estimated time to complete (e.g. '12 Weeks', '40 Hours')
 * - level: Skill level ('Beginner', 'Intermediate', 'All Levels')
 */

export const coursesData = [
  {
    id: 1,
    title: 'CS50: Introduction to Computer Science',
    description: 'An entry-level course taught by David J. Malan that teaches students how to think algorithmically and solve problems efficiently using C, Python, SQL, and JavaScript.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    category: 'Computer Science',
    courseUrl: 'https://pll.harvard.edu/course/cs50-introduction-computer-science',
    provider: 'Harvard University',
    duration: '12 Weeks',
    level: 'Beginner'
  },
  {
    id: 2,
    title: 'The Odin Project: Full Stack JavaScript',
    description: 'A complete free and open-source curriculum covering modern JavaScript, React, Node.js, Express, and databases, with real hands-on portfolio projects.',
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=800&q=80',
    category: 'Web Development',
    courseUrl: 'https://www.theodinproject.com/paths/full-stack-javascript',
    provider: 'The Odin Project',
    duration: 'Self-paced',
    level: 'Beginner to Intermediate'
  },
  {
    id: 3,
    title: 'Machine Learning Specialization',
    description: 'Master foundational machine learning concepts and algorithms taught by AI pioneer Andrew Ng, including supervised learning, neural networks, and decision trees.',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
    category: 'AI & Machine Learning',
    courseUrl: 'https://www.coursera.org/specializations/machine-learning-introduction',
    provider: 'DeepLearning.AI / Stanford',
    duration: '8 Weeks',
    level: 'Intermediate'
  },
  {
    id: 4,
    title: 'Python for Everybody Specialization',
    description: 'Learn to program and analyze data with Python. Develop programs to clean, analyze, and visualize data, scraping websites and interacting with databases.',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    category: 'Computer Science',
    courseUrl: 'https://www.py4e.com/',
    provider: 'University of Michigan',
    duration: 'Self-paced',
    level: 'Beginner'
  },
  {
    id: 5,
    title: 'Full Stack Open 2024',
    description: 'Deep dive into modern web development with React, Redux, Node.js, REST APIs, GraphQL, TypeScript, and CI/CD, created by University of Helsinki.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    category: 'Web Development',
    courseUrl: 'https://fullstackopen.com/en/',
    provider: 'University of Helsinki',
    duration: 'Self-paced',
    level: 'Intermediate'
  },
  {
    id: 6,
    title: 'AWS Cloud Practitioner Essentials',
    description: 'Fundamental cloud computing concepts, AWS core services, security, architecture, pricing, and support to build foundational cloud proficiency.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80',
    category: 'Cloud & DevOps',
    courseUrl: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/',
    provider: 'Amazon Web Services',
    duration: '6 Hours',
    level: 'Beginner'
  }
];
