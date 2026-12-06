/**
 * GrowFree - 3-Level Course Catalog Data
 * 
 * You can personally add, edit, or update categories, technologies, and YouTube course links here.
 * The application will automatically display all added content across the 3 interactive levels:
 * 
 * Level 1: Categories (e.g. Frontend Development, Backend Development, etc.)
 * Level 2: Technologies (e.g. HTML, CSS, JavaScript, React under Frontend)
 * Level 3: Individual YouTube Courses with direct links, thumbnails, and badges
 */

export const courseCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Master building responsive, engaging, and interactive user interfaces for the web.',
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?auto=format&fit=crop&w=900&q=80',
    color: '#3b82f6', // Blue accent
    technologies: [
      {
        id: 'html',
        name: 'HTML',
        level: 'Beginner',
        description: 'The standard markup language for creating the structure of web pages and web applications.',
        image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'html-yt-1',
            title: 'HTML Full Course for Beginners',
            provider: 'freeCodeCamp · YouTube',
            description: 'Learn HTML from scratch in this complete 2-hour beginner crash course with practical examples.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=kUMe1FH4CHE'
          },
          {
            id: 'html-yt-2',
            title: 'HTML in 100 Seconds',
            provider: 'Fireship · YouTube',
            description: 'A lightning-fast overview of semantic HTML, tags, and document structures for beginners.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=ok-plXXHlWw'
          }
        ]
      },
      {
        id: 'css',
        name: 'CSS3 & Flexbox/Grid',
        level: 'Beginner to Intermediate',
        description: 'Style, animate, and layout websites beautifully with modern CSS, Flexbox, and CSS Grid.',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'css-yt-1',
            title: 'CSS Tutorial - Zero to Hero',
            provider: 'freeCodeCamp · YouTube',
            description: 'Master CSS styling, responsive units, media queries, Flexbox, and modern CSS Grid layout.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=1Rs2ND1ryYc'
          },
          {
            id: 'css-yt-2',
            title: 'Flexbox & CSS Grid Masterclass',
            provider: 'Kevin Powell · YouTube',
            description: 'Deep dive into responsive layout techniques with practical modern UI design patterns.',
            level: 'Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=rg7Fvvl3taU'
          }
        ]
      },
      {
        id: 'javascript',
        name: 'JavaScript (Modern ES6+)',
        level: 'Beginner to Intermediate',
        description: 'The programming language of the web. Learn DOM manipulation, asynchronous code, and logic.',
        image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'js-yt-1',
            title: 'JavaScript Full Course for Beginners',
            provider: 'Bro Code · YouTube',
            description: 'Complete hands-on JavaScript tutorial covering variables, loops, arrays, functions, and DOM events.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=8dWL3wF_OMw'
          },
          {
            id: 'js-yt-2',
            title: 'JavaScript DOM Crash Course',
            provider: 'Traversy Media · YouTube',
            description: 'Learn how to interact with the DOM, handle events, build interactive forms, and make API fetch calls.',
            level: 'Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=0ik6X4DJKCc'
          }
        ]
      },
      {
        id: 'react',
        name: 'React.js',
        level: 'Intermediate',
        description: 'The world’s most popular UI library for building component-based Single Page Applications (SPAs).',
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'react-yt-1',
            title: 'React Course 2024 (Beginner to Pro)',
            provider: 'freeCodeCamp · YouTube',
            description: 'Build modern React applications with functional components, hooks, props, state, and API integrations.',
            level: 'Beginner to Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=bMknfKXIFA8'
          }
        ]
      },
      {
        id: 'bootstrap',
        name: 'Bootstrap & Tailwind CSS',
        level: 'Beginner',
        description: 'Rapid UI prototyping and styling with prebuilt components and utility-first CSS frameworks.',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'tailwind-yt-1',
            title: 'Tailwind CSS Full Course for Beginners',
            provider: 'Dave Gray · YouTube',
            description: 'Learn how to design clean, responsive user interfaces quickly using Tailwind CSS utility classes.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=lCxcTsOHrjo'
          }
        ]
      }
    ]
  },
  {
    id: 'backend',
    title: 'Backend Development',
    description: 'Architect scalable web servers, RESTful APIs, databases, authentication, and server-side business logic.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
    color: '#10b981', // Emerald accent
    technologies: [
      {
        id: 'nodejs',
        name: 'Node.js & Express',
        level: 'Beginner to Intermediate',
        description: 'Server-side JavaScript environment for building lightning-fast RESTful APIs and real-time backends.',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'node-yt-1',
            title: 'Node.js and Express.js Full Course',
            provider: 'freeCodeCamp · YouTube',
            description: 'Learn Node.js core modules, routing with Express, middleware, environment variables, and REST APIs.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=Oe421EPjeBE'
          }
        ]
      },
      {
        id: 'python-backend',
        name: 'Python (Django & FastAPI)',
        level: 'Beginner to Intermediate',
        description: 'Build enterprise-grade web applications and high-performance asynchronous APIs with Python.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'django-yt-1',
            title: 'Django Course for Beginners',
            provider: 'Programming with Mosh · YouTube',
            description: 'Build robust backend architectures with Django ORM, authentication, admin dashboard, and templates.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=rHux0gMZ3Eg'
          }
        ]
      },
      {
        id: 'databases',
        name: 'Databases (SQL & MongoDB)',
        level: 'Beginner to Intermediate',
        description: 'Data modeling, relational schemas with PostgreSQL/MySQL, and document stores with MongoDB.',
        image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'sql-yt-1',
            title: 'SQL Tutorial - Full Database Course for Beginners',
            provider: 'freeCodeCamp · YouTube',
            description: 'Master SQL fundamentals, table creation, CRUD operations, joins, aggregations, and subqueries.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=HXV3zeQKqGY'
          }
        ]
      }
    ]
  },
  {
    id: 'soft-skills',
    title: 'Soft Skills & Career Prep',
    description: 'Elevate your communication, technical resume, interview presence, and collaborative mindset for career success.',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80',
    color: '#8b5cf6', // Purple accent
    technologies: [
      {
        id: 'resume-interview',
        name: 'Tech Resume & Interview Mastery',
        level: 'All Levels',
        description: 'Stand out to recruiters with an ATS-friendly resume and master behavioral / HR interview frameworks.',
        image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'resume-yt-1',
            title: 'How to Build a Winning Tech Resume',
            provider: 'Jeff Su · YouTube',
            description: 'Step-by-step walkthrough to craft a high-impact developer resume that lands interviews.',
            level: 'All Levels',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=Tt08KmFfIYQ'
          }
        ]
      },
      {
        id: 'communication',
        name: 'Workplace Communication & Teamwork',
        level: 'All Levels',
        description: 'Effective communication in engineering teams, code review etiquette, and cross-functional leadership.',
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'comm-yt-1',
            title: 'Communication Skills for Software Engineers',
            provider: 'Engineering Leadership · YouTube',
            description: 'How to explain technical ideas clearly, negotiate deadlines, and present to non-technical stakeholders.',
            level: 'All Levels',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=HAnw168huqA'
          }
        ]
      }
    ]
  },
  {
    id: 'ai-data-science',
    title: 'AI & Data Science',
    description: 'Dive into machine learning, deep neural networks, computer vision, natural language processing, and modern LLMs.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    color: '#06b6d4', // Cyan accent
    technologies: [
      {
        id: 'python-ai',
        name: 'Python for AI & Math',
        level: 'Beginner',
        description: 'NumPy, linear algebra, vectorization, and calculus essentials for artificial intelligence.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'ai-python-1',
            title: 'Python for Machine Learning Full Course',
            provider: 'freeCodeCamp · YouTube',
            description: 'Master Python libraries NumPy, Pandas, and Matplotlib specifically for data science and AI.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=LHBE6Q9XlzI'
          }
        ]
      },
      {
        id: 'machine-learning',
        name: 'Machine Learning Algorithms',
        level: 'Intermediate',
        description: 'Supervised and unsupervised models: regression, classification, random forests, and gradient boosting.',
        image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'ml-yt-1',
            title: 'Machine Learning Course for Beginners',
            provider: 'freeCodeCamp · YouTube',
            description: 'Hands-on practical guide using Scikit-Learn to build, evaluate, and fine-tune predictive models.',
            level: 'Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=i_LwzRVP7bg'
          }
        ]
      },
      {
        id: 'generative-ai',
        name: 'Generative AI & LLMs',
        level: 'Intermediate',
        description: 'Transformers, prompt engineering, LangChain, RAG architecture, and fine-tuning open-source LLMs.',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'genai-yt-1',
            title: 'Generative AI Full Course for Beginners',
            provider: 'freeCodeCamp · YouTube',
            description: 'Comprehensive introduction to generative models, vector databases, embeddings, and LangChain.',
            level: 'Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=mEsleV16qdo'
          }
        ]
      }
    ]
  },
  {
    id: 'programming-dsa',
    title: 'Programming & DSA',
    description: 'Strengthen core computer science foundations, algorithm efficiency (Big O), and ace technical coding rounds.',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80',
    color: '#f59e0b', // Amber accent
    technologies: [
      {
        id: 'cpp',
        name: 'C++ with Data Structures',
        level: 'Beginner to Intermediate',
        description: 'Pointers, memory management, object-oriented concepts, and Standard Template Library (STL).',
        image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'cpp-yt-1',
            title: 'C++ Programming Tutorial for Beginners',
            provider: 'freeCodeCamp · YouTube',
            description: 'Learn C++ fundamentals from basics to advanced object-oriented programming concepts.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=vLnPwxZdW4Y'
          }
        ]
      },
      {
        id: 'java-dsa',
        name: 'Java & Algorithms',
        level: 'Beginner to Intermediate',
        description: 'Robust OOP design, Java Collections Framework, and problem solving patterns for coding interviews.',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'java-yt-1',
            title: 'Java Full Course for Beginners',
            provider: 'Bro Code · YouTube',
            description: 'Complete hands-on Java course covering syntax, OOP classes, inheritance, interfaces, and collections.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=xk4_1vDrzzo'
          }
        ]
      },
      {
        id: 'dsa-patterns',
        name: 'DSA Patterns & LeetCode',
        level: 'Intermediate to Advanced',
        description: 'Arrays, Linked Lists, Trees, Graphs, Dynamic Programming, Two Pointers, and Sliding Window.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'dsa-yt-1',
            title: 'Data Structures and Algorithms for Beginners',
            provider: 'Programming with Mosh · YouTube',
            description: 'Visual, intuitive introduction to Stacks, Queues, Linked Lists, and Big-O runtime analysis.',
            level: 'Beginner to Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=BBpAmxU_NQo'
          }
        ]
      }
    ]
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Turn raw data into actionable insights with Excel, SQL queries, interactive dashboards, and business intelligence.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    color: '#ec4899', // Pink accent
    technologies: [
      {
        id: 'excel-sheets',
        name: 'Advanced Excel & Google Sheets',
        level: 'Beginner',
        description: 'Pivot tables, VLOOKUP/XLOOKUP, formulas, data cleaning, and dynamic spreadsheet dashboards.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'excel-yt-1',
            title: 'Excel for Data Analysis Full Course',
            provider: 'freeCodeCamp · YouTube',
            description: 'Master spreadsheet analytics, cleaning unstructured datasets, and creating executive summary reports.',
            level: 'Beginner',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=OOWAkzQKbxg'
          }
        ]
      },
      {
        id: 'powerbi-tableau',
        name: 'Power BI & Tableau',
        level: 'Beginner to Intermediate',
        description: 'Transform complex business numbers into stunning interactive visual charts and story dashboards.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
        courses: [
          {
            id: 'powerbi-yt-1',
            title: 'Power BI Full Course for Beginners',
            provider: 'Edureka · YouTube',
            description: 'Connect data sources, build DAX measures, and design full interactive business intelligence reports.',
            level: 'Beginner to Intermediate',
            isFree: true,
            thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
            youtubeUrl: 'https://www.youtube.com/watch?v=3u7UDb9h91I'
          }
        ]
      }
    ]
  }
];
