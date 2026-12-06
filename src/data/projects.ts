export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  thumbnailUrl?: string;
  visualType: 'image' | 'quizmaster-svg';
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'portfolio-publisher',
    index: '01',
    title: 'Portfolio Publisher',
    shortTitle: 'Portfolio Publisher',
    category: 'Full-Stack Web Platform',
    description:
      'A Flask-based personal portfolio creation platform where users can create and manage their own personal portfolios.',
    technologies: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript', 'PostgreSQL'],
    githubUrl: 'https://github.com/arahulroshan/rahul-roshan-portfolio.git',
    liveDemoUrl: 'https://portfolio-publisher.onrender.com',
    thumbnailUrl: '/src/assets/images/project_portfolio_publisher_1796576865956.jpg',
    visualType: 'image',
    highlights: [
      'Dynamic portfolio creation and content management workflow',
      'Server-rendered Flask backend backed by PostgreSQL persistence',
      'Deployed live on Render for public portfolio publishing',
    ],
  },
  {
    id: 'netflix-eda',
    index: '02',
    title: 'Netflix Movies & TV Shows EDA',
    shortTitle: 'Netflix EDA',
    category: 'Exploratory Data Analysis',
    description:
      'An exploratory data analysis project analyzing Netflix movies and TV shows, including content distribution, trends and visualization.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab'],
    githubUrl:
      'https://github.com/arahulroshan/Netflix-Movies-TV-Shows-Data-Visualization',
    thumbnailUrl: '/src/assets/images/project_netflix_eda_1796576867003.jpg',
    visualType: 'image',
    highlights: [
      'Cleaned and structured catalog dataset using Pandas and NumPy',
      'Visualized release trends, rating distributions, and regional splits',
      'Interactive notebook analysis authored in Google Colab',
    ],
  },
  {
    id: 'customer-churn',
    index: '03',
    title: 'Customer Churn & Sales Analysis',
    shortTitle: 'Churn & Sales Analysis',
    category: 'Data Analytics',
    description:
      'A data analysis project exploring customer churn patterns and sales insights through data cleaning, analysis and visualization.',
    technologies: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Google Colab'],
    githubUrl: 'https://github.com/arahulroshan/Customer-Churn-Sales-Analysis.git',
    thumbnailUrl: '/src/assets/images/project_customer_churn_1796576867287.jpg',
    visualType: 'image',
    highlights: [
      'End-to-end preprocessing, outlier inspection, and feature profiling',
      'Segmented customer retention and revenue contribution metrics',
      'Clear Matplotlib visualizations surfacing churn risk drivers',
    ],
  },
  {
    id: 'saas-pricing-cards',
    index: '04',
    title: 'SaaS Pricing Cards',
    shortTitle: 'SaaS Pricing Cards',
    category: 'Frontend UI System',
    description:
      'A modern responsive pricing-card interface with attractive layouts, interactive UI elements and clean frontend design.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/arahulroshan/SaaS-Pricing-Cards.git',
    thumbnailUrl: '/src/assets/images/project_saas_pricing_1796576867037.jpg',
    visualType: 'image',
    highlights: [
      'Responsive multi-tier card hierarchy with highlighted featured plan',
      'Interactive billing toggle and hover elevation states',
      'Cross-browser CSS grid and flexbox alignment',
    ],
  },
  {
    id: 'taskflow-todo',
    index: '05',
    title: 'TaskFlow – Interactive To-Do List',
    shortTitle: 'TaskFlow',
    category: 'Productivity Web App',
    description:
      'A browser-based task management application that allows users to add, complete and manage tasks using browser LocalStorage.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation', 'LocalStorage'],
    githubUrl: 'https://github.com/arahulroshan/ToDo-List-.git',
    liveDemoUrl: 'https://arahulroshan.github.io/ToDo-List-/',
    thumbnailUrl: '/src/assets/images/project_taskflow_todo_1796576867659.jpg',
    visualType: 'image',
    highlights: [
      'Instant task creation, completion toggles, and deletion',
      'Zero-backend persistence powered by browser LocalStorage',
      'Clean DOM state updates with live task organization',
    ],
  },
  {
    id: 'atmosphere-weather',
    index: '06',
    title: 'Atmosphere – Live Weather Dashboard',
    shortTitle: 'Atmosphere',
    category: 'API Integration App',
    description:
      'A responsive weather dashboard using API integration and asynchronous JavaScript to display weather information.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Fetch API', 'Async/Await'],
    githubUrl: 'https://github.com/arahulroshan/Weather-Dashboard.git',
    liveDemoUrl: 'https://arahulroshan.github.io/Weather-Dashboard/',
    thumbnailUrl: '/src/assets/images/project_atmosphere_weather_1796576868188.jpg',
    visualType: 'image',
    highlights: [
      'Asynchronous Fetch API integration with error-resilient state handling',
      'Live city weather metrics rendered in a responsive dashboard layout',
      'Hosted and accessible via GitHub Pages',
    ],
  },
  {
    id: 'quizmaster',
    index: '07',
    title: 'QuizMaster',
    shortTitle: 'QuizMaster',
    category: 'Interactive Quiz Platform',
    description:
      'An interactive multi-topic quiz platform with topic selection, difficulty levels, dynamic questions, scoring and results.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/arahulroshan/Quiz-Master',
    liveDemoUrl: 'https://arahulroshan.github.io/Quiz-Master/',
    visualType: 'quizmaster-svg',
    highlights: [
      'Multi-topic catalog paired with selectable difficulty tiers',
      'Dynamic question progression, live answer validation, and scoring',
      'End-of-session performance summary view',
    ],
  },
];
