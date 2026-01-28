
import { Project, Skill } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'weather-app',
    title: 'Weather App',
    description: 'A responsive weather application fetching real-time data from a weather API with dynamic backgrounds.',
    image: 'https://i.imgur.com/O79AaG2.png',
    github: 'https://github.com/Haoyuux/weather-app-sample',
    demo: 'https://weather-app-sample-three.vercel.app/',
    tags: ['React', 'API', 'Tailwind']
  },
  {
    id: 'expense-tracker',
    title: 'Expense Tracker',
    description: 'Track your daily expenses with interactive charts and easy CRUD operations for better financial planning.',
    image: 'https://i.imgur.com/mPtLIT7.png',
    github: 'https://github.com/Haoyuux/Expense-tracker-app',
    demo: 'https://expense-tracker-app-teal-seven.vercel.app/',
    tags: ['React', 'D3.js', 'Context API']
  },
  {
    id: 'contact-app',
    title: 'Contact App',
    description: 'A contact management app with add, edit, delete, and search functionality to keep your network organized.',
    image: 'https://i.imgur.com/0leZ4FE.png',
    github: 'https://github.com/Haoyuux?tab=repositories&q=&type=&language=&sort=',
    demo: 'https://contact-app-rust-beta.vercel.app/',
    tags: ['JavaScript', 'LocalStorage', 'CSS3']
  },
  {
    id: 'cola-portfolio',
    title: 'Coca-Cola Inspired Portfolio',
    description: 'A portfolio inspired by Coca-Colas branding, showcasing creative UI, bold typography, and fluid animations.',
    image: 'https://i.imgur.com/jnYnJa2.png',
    github: 'https://github.com/Haoyuux/cola-inspired-portfolio',
    demo: 'https://cola-inspired-portfolio-5z03b1l71-kaiis-projects-cfb147cf.vercel.app/',
    tags: ['Framer Motion', 'Design', 'React']
  }
];

export const SKILLS: Skill[] = [
  // Languages
  { name: 'JavaScript', category: 'languages' },
  { name: 'TypeScript', category: 'languages' },
  { name: 'C#', category: 'languages' },
  { name: 'HTML', category: 'languages' },
  { name: 'CSS', category: 'languages' },
  { name: 'MySQL', category: 'languages' },
  { name: 'PHP', category: 'languages' },
  // Frameworks & Technologies
  { name: 'Angular', category: 'frameworks' },
  { name: 'ASP.NET', category: 'frameworks' },
  { name: 'ASP.NET Zero', category: 'frameworks' },
  { name: 'Web API', category: 'frameworks' },
  { name: 'React', category: 'frameworks' },
  // Tools
  { name: 'Git', category: 'tools' },
  { name: 'Sourcetree', category: 'tools' },
  { name: 'DiffMerge', category: 'tools' },
  { name: 'Amazon S3', category: 'tools' },
  { name: 'SQL Server Management Studio (SSMS)', category: 'tools' },
  { name: 'XAMPP', category: 'tools' },
  { name: 'Jira', category: 'tools' },
];

export const BIO = "I'm Blaise Pascal Mercado, a dedicated Full-Stack Web Developer with a strong focus on enterprise-grade solutions. My expertise bridges the gap between modern frontend frameworks like Angular and React and robust backend technologies such as ASP.NET and C#. I specialize in building scalable, efficient, and user-centric digital products.";
