export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    focus: string;
    iconKey:
      | 'python'
      | 'js'
      | 'html'
      | 'css'
      | 'sql'
      | 'pandas'
      | 'numpy'
      | 'matplotlib'
      | 'eda'
      | 'ml'
      | 'analysis'
      | 'flask'
      | 'git'
      | 'github'
      | 'vscode'
      | 'colab'
      | 'sqlite'
      | 'mongodb'
      | 'linux';
  }[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for software, web, and querying',
    items: [
      { name: 'Python', focus: 'Data science, scripting & Flask backends', iconKey: 'python' },
      { name: 'JavaScript', focus: 'Interactive DOM, async APIs & UI logic', iconKey: 'js' },
      { name: 'HTML', focus: 'Semantic document architecture', iconKey: 'html' },
      { name: 'CSS', focus: 'Responsive grid, animations & dark glass', iconKey: 'css' },
      { name: 'SQL', focus: 'Relational querying & schema design', iconKey: 'sql' },
    ],
  },
  {
    id: 'data-science',
    title: 'Data Science',
    subtitle: 'Wrangling, numerical analysis, and visualization',
    items: [
      { name: 'Pandas', focus: 'DataFrames, cleaning & aggregation', iconKey: 'pandas' },
      { name: 'NumPy', focus: 'Vectorized arrays & numerical computing', iconKey: 'numpy' },
      { name: 'Matplotlib', focus: 'Statistical plots & trend charts', iconKey: 'matplotlib' },
      {
        name: 'Exploratory Data Analysis',
        focus: 'Pattern discovery & dataset profiling',
        iconKey: 'eda',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    subtitle: 'Foundational intelligence and insight extraction',
    items: [
      {
        name: 'Machine Learning Fundamentals',
        focus: 'Supervised & unsupervised concepts',
        iconKey: 'ml',
      },
      {
        name: 'Data Analysis',
        focus: 'Turning raw records into actionable insights',
        iconKey: 'analysis',
      },
    ],
  },
  {
    id: 'frameworks-tools',
    title: 'Frameworks & Tools',
    subtitle: 'Frameworks, databases, and developer workflows',
    items: [
      { name: 'Flask', focus: 'Python web backend & routing', iconKey: 'flask' },
      { name: 'Git', focus: 'Branching, commits & version control', iconKey: 'git' },
      { name: 'GitHub', focus: 'Repository hosting & Pages deployment', iconKey: 'github' },
      { name: 'VS Code', focus: 'Primary code editor & debugging', iconKey: 'vscode' },
      { name: 'Google Colab', focus: 'Cloud notebooks for Python & EDA', iconKey: 'colab' },
      { name: 'SQLite', focus: 'Lightweight embedded SQL storage', iconKey: 'sqlite' },
      { name: 'MongoDB', focus: 'Document-oriented NoSQL databases', iconKey: 'mongodb' },
      { name: 'Linux', focus: 'Shell scripting, CLI workflows & system tools', iconKey: 'linux' },
    ],
  },
];
