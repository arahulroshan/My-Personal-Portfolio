export interface ExperienceItem {
  id: string;
  index: string;
  organization: string;
  roleOrDomain: string;
  mode: string;
  durationLabel: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'thiranex-ds',
    index: '01',
    organization: 'Thiranex',
    roleOrDomain: 'Data Science',
    mode: 'Remote',
    durationLabel: 'June 16, 2026 – July 17, 2026',
    highlights: [
      'Four weekly project tasks.',
      'Practical Data Science experience.',
      'Project-based learning.',
    ],
  },
  {
    id: 'interncircle-fullstack',
    index: '02',
    organization: 'InternCircle',
    roleOrDomain: 'Virtual Intern – Fullstack Web Development',
    mode: 'Virtual',
    durationLabel: 'Start Date: November 19, 2026 · Planned End Date: December 19, 2026',
    highlights: [
      'Five assigned projects.',
      'Self-paced learning.',
      'Project-based development.',
    ],
  },
];
