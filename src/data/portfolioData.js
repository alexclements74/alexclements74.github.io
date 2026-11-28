import bookerImage from '../assets/booker-sample-photo.jpg'
import embodiedAssistantImage from '../assets/embodied-assistant-sample-photo.jpg'
import enrollImage from '../assets/enroll-sample-photo.jpg'
import resumeFile from '../assets/Resume_Alex_Clements_October_2026.pdf'
import supervrketImage from '../assets/supervrket-sample-photo.jpg'
import rogueShipsImage from '../assets/rogueships-teaser.svg'
import whereInTheWorldImage from '../assets/where-in-the-world.png'

// Top of page with quick info
export const profile = {
  name: 'Alex Clements',
  role: 'Full-Stack Developer',
  location: 'Ottawa, Ontario, Canada',
  email: 'alex.clements.cci@gmail.com',
  headlineTag: 'Full-Stack Developer • Udemy Instructor',
  headline: 'Alex Clements',
  intro:
    "I'm a software developer based in Ottawa, Ontario. I build web applications, develop games, and create programming courses.",
  about:
    'I enjoy working on projects that have a positive impact, whether that\'s improving user experiences, streamlining workflows, or building tools that empower change. I\'m passionate about learning new technologies and assisting others in their development journeys.',
  quickFacts: [
    {
      label: 'Years Building',
      value: '8+',
    },
    {
      label: 'Applications Developed',
      value: '30+',
    },
    {
      label: 'Students Taught',
      value: '100+',
    },
  ],
}

// Short cards used in the About section
export const focusAreas = [
  { label: 'Currently working on', project: 'RogueShips', description: 'A turn-based naval strategy game built in Unity.' },
  { label: 'Recently released', project: 'Where in the World', description: 'A browser-based geography puzzle game.' },
]

// Featured projects shown on the homepage
export const projectHighlights = [
  {
    featured: true,
    title: 'Where in the World',
    id: 'where-in-the-world',
    year: '2026',
    status: 'completed',
    summary:
      'A browser-based geography puzzle game featuring country identification, geographic relationships, and interactive map challenges. Play daily challenges and Weekly Atlas puzzles, track personal statistics, or replay seeded games.',
    technicalDetails: [
      { title: 'Seeded puzzles', description: 'Seeded random generation supports replayable games, alongside daily and weekly challenges.' },
      { title: 'Geographic data and maps', description: 'Python scripts prepare geographic datasets used by the game, while MapLibre GL JS powers interactive map challenges.' },
      { title: 'Local progress', description: 'Game progress and player history are stored locally in the browser.' },
    ],
    image: {
      src: whereInTheWorldImage,
      alt: 'Where in the World home page screenshot, showing the game\'s different features.',
    },
    stack: ['React', 'TypeScript', 'Vite', 'MapLibre GL JS', 'Python'],
    links: [{ label: 'Play the game', url: 'https://whereintheworldgame.pages.dev/' }],
  },
  {
    featured: true,
    title: 'RogueShips',
    id: 'rogueships',
    year: '2026',
    status: 'in-progress',
    summary:
      'A 2D turn-based naval strategy game combining classic Battleship-inspired combat with roguelike progression. Currently in development using Unity, with a focus on strategic combat, replayability, and modular gameplay systems.',
    image: {
      src: rogueShipsImage,
      alt: 'Conceptual teaser showing an abstract ship on a tactical grid (not actual screenshot).',
      enlarge: false,
    },
    stack: ['Unity', 'C#', '2D Game Development'],
  },
  {
    featured: true,
    title: 'Embodied Assistant',
    year: '2026',
    // other options are: 'in-progress' and 'on-hold'.
    status: 'completed',
    summary:
      'A prototype assistant for task guidance through conversation and camera-based interaction. The mobile app supports chat, voice and an embodied assistant workflow.',
    technicalDetails: [
      { title: 'Mobile and API', description: 'A React Native and Expo app communicates with a FastAPI backend for chat and embodied interactions.' },
      { title: 'Camera and conversation', description: 'The embodied workflow sends image and text input to the backend, which records messages and uses session context to generate a response.' },
      { title: 'Conversation history', description: 'Backend conversation and message records associate interactions with users and sessions.' },
    ],
    // impact: '',
    image: {
      src: embodiedAssistantImage,
      alt: 'Embodied Assistant UI screenshot',
    },
    aiDisclaimer:
      "This project explores multimodal AI to assist users in real-world tasks. With that said, I am well aware of the many issues with current genAI systems. I was okay working with them for the project as it was a small-scale prototype. I minimized the usage of genAI as best I could. In addition, I made sure to make as clear as possible that the assistant is just that - an assistant. ",
    stack: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'LLMs', 'Speech Recognition'],
    links: [
    //   {
    //     label: 'Demo Video',
    //     url: 'https://example.com',
    //   },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/alexclements74/embodied-assistant',
      },
    ],
  },
  {
    featured: true,
    title: 'Supervrket',
    year: '2025',
    status: 'completed',
    summary:
      'A Unity-based VR game in which players complete levels as a grocery store cashier. Players scan and bag items for customer orders while working toward each level’s order target.',
    technicalDetails: [
      { title: 'Checkout system', description: 'Developed an interactive point-of-sale system that manages item scanning, pricing, transaction validation, and bagging within a simulated supermarket environment.' },
      { title: 'Customer orders', description: 'Customer orders are generated dynamically from a collection of products, creating varying checkout scenarios and maintaining gameplay variety across levels.' },
      { title: 'Game progression', description: 'Configurable level data defines time constraints and customer order targets, allowing new gameplay challenges to be created without modifying the core gameplay logic.' },
      { title: 'Accessibility', description: 'Incorporates accessibility considerations into the VR experience through visual captions, configurable settings, and accommodations for different player needs.' },
    ],
    // impact: '',
    image: {
      src: supervrketImage,
      alt: 'Supervrket VR game screenshot',
    },
    stack: ['Unity', 'VR', 'C#'],
    links: [
      {
        label: 'Demo Video',
        url: 'https://youtu.be/oP-t2HZp_K0',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/alexclements74/supervrket',
      },
    ],
  },
  {
    featured: true,
    title: 'Enroll',
    year: '2022',
    status: 'completed',
    summary:
      'An Android app for managing and tracking educational courses.',
    // impact: '',
    image: {
      src: enrollImage,
      alt: 'Enroll Android app screenshot',
    },
    stack: ['Java', 'Mobile Development', 'Android Studio'],
    links: [
    //   {
    //     label: 'Demo',
    //     url: 'https://example.com',
    //   },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/alexclements74/Enroll',
      },
    ],
  },
  {
    featured: true,
    title: 'Booker',
    year: '2022',
    status: 'completed',
    summary:
      'A modern hotel booking platform built with a PERN stack.',
    // impact: '',
    image: {
      src: bookerImage,
      alt: 'Booker hotel booking platform screenshot',
    },
    stack: ['PostgreSQL', 'Express', 'React', 'Node.js', 'JavaScript'],
    links: [
    //   {
    //     label: 'Demo Video',
    //     url: 'https://example.com',
    //   },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/alexclements74/Booker',
      },
    ],
  },
]

// Experience / roles
export const experience = [
  {
    role: 'Curriculum Developer',
    company: 'Claremont Communications',
    location: 'Ottawa, ON',
    period: '2023, 2025 & 2026',
    summary:
      'Developed technical curriculum, labs, and programming exercises covering AWS, Databricks, JVM technologies, databases, and cloud computing.',
    highlights: [
      'Refactored a legacy application into a production-ready PERN (PostgreSQL, Express.js, React, Node.js) web application, improving maintainability and modernizing the software architecture.',
      'Independently designed and developed two complete technical training courses covering Python database programming and SQL fundamentals, including lectures, coding demos, and labs.',
      'Consulted with clients to identify software requirements and recommend improvements to application architecture and development workflows.',
      'Tested software labs and training environments, identifying issues and improving course quality before release.',
    ],
    stack: ['Python', 'PostgreSQL', 'React', 'Node.js', 'AWS', 'Databricks', 'Springboot'],
  },
  {
    role: 'Deputy Information Management Officer',
    company: 'Department of National Defence',
    location: 'Ottawa, ON',
    period: 'May 2024 - April 2025',
    summary:
      'Built and maintained digital information systems for operational efficiency.',
    highlights: [
      'Designed and developed an internal Office Map application integrated with Microsoft Power BI and Power Apps to improve workplace information accessibility.',
      'Automated business processes using Microsoft 365 technologies, Power Automate, Power Apps, and SharePoint solutions.',
      'Collaborated with cross-functional teams to improve software development workflows and promote agile practices.',
    ],
    stack: ['Power BI', 'Power Apps', 'Microsoft 365', 'Power Automate'],
  },
]

// Education entries
export const education = [
  {
    program: 'Honours BSc Computer Science',
    institution: 'University of Ottawa',
    location: 'Ottawa, ON',
    period: '2021 - 2026',
    details: 'Focused on software design, web application development, databases, and practical team projects.',
    coursework: ['Software Engineering', 'Database Design', 'Web Development', 'Algorithms'],
  },
  // potentially add high school here later
]

// Published courses section
export const courses = [
  {
    title: 'Python for Databases: Learning Data Management with Python',
    platform: 'Udemy',
    year: 'Published',
    summary:
      'A hands-on introduction to data management workflows using Python with practical database integration examples.',
    // stats: ,
    topics: ['Python', 'SQL', 'Data Management', 'RDBMS Integration'],
    url: 'https://www.udemy.com/course/python-for-databases/',
  },
  {
    title: 'SQL For Beginners - Essential Query Skills',
    platform: 'Udemy',
    year: 'Published',
    summary:
      'A beginner-focused SQL fundamentals course that emphasizes practical querying patterns used in real projects.',
    // stats: ,
    topics: ['SQL', 'PostgreSQL', 'RDBMS\'', 'Database Fundamentals'],
    url: 'https://www.udemy.com/course/sql-for-beginners-essential-query-skills/',
  },
]

// Skills grouped for recruiter-friendly scanning
export const skills = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Accessibility'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'Python', 'FastAPI', 'Java', 'REST APIs', 'Spring Boot'],
  },
  {
    category: 'Data',
    items: ['SQL', 'PostgreSQL', 'MySQL', 'SQLite', 'Power Platform'],
  },
  {
    category: 'Geospatial',
    items: ['MapLibre GL JS', 'Geographic Data Processing'],
  },
  {
    category: 'Video Game Dev',
    items: ['Unity', 'C#', 'C++','XR', 'VR', 'Game Design'],
  },
  {
    category: 'Systems',
    items: ['Windows', 'macOS', 'Linux', 'AWS', 'Oracle Cloud'],
  },
  {
    category: 'Tools + Delivery',
    items: ['Git/GitHub', 'Vite', 'CI/CD', 'Docker', 'Agile Collaboration'],
  },
]

// Contact/social links 
export const socialLinks = [
  {
    label: 'Email',
    url: 'mailto:alex.clements.cci@gmail.com',
  },
  {
    label: 'GitHub',
    url: 'https://github.com/alexclements74',
  },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/alexclements74/',
  },
  {
    label: 'Resume',
    url: resumeFile,
  },
  {
    label: 'Udemy',
    url: 'https://www.udemy.com/user/alex-clements-11/',
  }
]
