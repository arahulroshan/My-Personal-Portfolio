export interface ProfileConfig {
  fullName: string;
  shortBrandFirst: string;
  shortBrandLast: string;
  kicker: string;
  subtitle: string;
  introQuote: string;
  aboutParagraphs: string[];
  /**
   * To use your real portrait photo permanently:
   * 1. Place your image file inside `/public/profile.jpg` (or `.png`).
   * 2. Set `portraitUrl` below to `"/profile.jpg"`.
   * Leave as `null` to display the geometric monogram portrait frame
   * (or preview a photo directly in the browser using the portrait switcher).
   */
  portraitUrl: string | null;
  education: {
    institution: string;
    location: string;
    degree: string;
    period: string;
    cgpa: string;
  };
  socials: {
    github: string;
    linkedin: string;
  };
  contact: {
    email: string;
    whatsapp: string;
    whatsappUrl: string;
    /**
     * Optional Formspree endpoint (e.g. `https://formspree.io/f/your_id`).
     * Configure via `VITE_FORMSPREE_ENDPOINT` in `.env`.
     */
    formspreeEndpoint: string;
  };
}

export const PROFILE: ProfileConfig = {
  fullName: 'A. RAHUL ROSHAN',
  shortBrandFirst: 'RAHUL',
  shortBrandLast: 'ROSHAN',
  kicker: 'AI & DATA SCIENCE STUDENT',
  subtitle: 'PYTHON DEVELOPER / DATA SCIENCE ENTHUSIAST',
  introQuote:
    'Exploring the power of AI, transforming data into insights and building interactive digital experiences through technology.',
  aboutParagraphs: [
    'I am A. Rahul Roshan, an aspiring Artificial Intelligence and Data Science professional pursuing my B.Tech degree.',
    'I am passionate about Python programming, data analysis, machine learning and full-stack web development.',
    'I enjoy transforming ideas into practical applications and continuously developing my technical knowledge through hands-on projects and learning.',
  ],
  portraitUrl: '/assets/aistudio/profile.png_bf59156d.jpeg',
  education: {
    institution: 'Thamirabharani Engineering College',
    location: 'Tirunelveli, Tamil Nadu, India',
    degree: 'B.Tech Artificial Intelligence & Data Science',
    period: '2024–2028',
    cgpa: '8.2/10',
  },
  socials: {
    github: 'https://github.com/arahulroshan',
    linkedin: 'https://linkedin.com/in/a-rahul-roshan23',
  },
  contact: {
    email: 'rahulroshan2306@gmail.com',
    whatsapp: '9080937405',
    whatsappUrl: 'https://wa.me/919080937405',
    formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  },
};
